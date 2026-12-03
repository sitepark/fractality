import resolver from '../src/resolver.js';

function fakeSource(findResult) {
    return {
        find: () => findResult,
        engine: () => ({ render: () => 'rendered' }),
    };
}

describe('resolver', () => {
    describe('.context()', () => {
        it('resolves a @@ reference to an existing component by rendering it', async () => {
            const entity = {
                context: {},
                viewPath: '/some/view.hbs',
                content: 'content',
                toJSON: () => ({}),
            };
            const context = { reference: '@@existing' };
            const resolved = await resolver.context(context, fakeSource(entity));
            expect(resolved).toEqual({ reference: 'rendered' });
        });

        it('resolves to null and warns, instead of throwing, for a @@ reference to a non-existent component', async () => {
            const context = { reference: '@@does-not-exist' };
            await expect(resolver.context(context, fakeSource(undefined))).resolves.toEqual({ reference: null });
        });

        describe('@ references', () => {
            function referenceSource(entities) {
                const source = {
                    lookups: [],
                    find(handle) {
                        source.lookups.push(handle);
                        return entities[handle];
                    },
                };
                return source;
            }

            function entities() {
                return {
                    '@leaf': { context: { value: 'leaf' } },
                    '@branch': { context: { leaf: '@leaf', label: 'branch' } },
                };
            }

            it('resolves each referenced entity only once per call', async () => {
                const source = referenceSource(entities());
                const context = { one: '@branch', two: '@branch', three: '@branch.leaf' };

                const resolved = await resolver.context(context, source);

                expect(resolved).toEqual({
                    one: { leaf: { value: 'leaf' }, label: 'branch' },
                    two: { leaf: { value: 'leaf' }, label: 'branch' },
                    three: { value: 'leaf' },
                });
                expect(source.lookups.filter((handle) => handle === '@leaf')).toHaveLength(1);
            });

            it('hands every reference its own copy of the resolved context', async () => {
                const source = referenceSource(entities());

                const resolved = await resolver.context({ one: '@branch', two: '@branch' }, source);
                resolved.one.leaf.value = 'changed';

                expect(resolved.two.leaf.value).toBe('leaf');
            });

            it('shares resolved references across calls given the same cache', async () => {
                const source = referenceSource(entities());
                const cache = new Map();

                await resolver.context({ one: '@branch' }, source, cache);
                await resolver.context({ two: '@branch' }, source, cache);

                expect(source.lookups.filter((handle) => handle === '@leaf')).toHaveLength(1);
            });

            it('does not reuse resolved references across calls without a shared cache', async () => {
                const all = entities();
                const source = referenceSource(all);

                await resolver.context({ one: '@branch' }, source);
                all['@leaf'].context.value = 'updated';
                const resolved = await resolver.context({ one: '@branch' }, source);

                expect(resolved.one.leaf.value).toBe('updated');
            });
        });
    });
});
