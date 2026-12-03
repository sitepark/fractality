import _ from 'lodash';
import Log from './log.js';
import { awaitProps } from './utils.js';

export default {
    entity(entity) {
        if (entity.isComponent) {
            entity = entity.variants().default();
        }
        return entity;
    },

    /**
     * Resolves `@handle` references in a context.
     *
     * `cache` maps referenced entities to their resolved context, so each referenced entity is
     * resolved only once instead of once per reference. Pass the same cache to share resolved
     * references across calls; it must not outlive the entities' contexts.
     */
    context(context, source, cache = new Map()) {
        const self = this;

        function resolveEntityContext(entity) {
            let pending = cache.get(entity);
            if (!pending) {
                pending = resolve(entity.context);
                cache.set(entity, pending);
            }
            return pending;
        }

        function resolve(obj) {
            if (!obj) {
                return Promise.resolve(null);
            }

            if (_.isArray(obj)) {
                return Promise.all(_.map(obj, mapper));
            }
            return awaitProps(_.mapValues(obj, mapper));
        }

        function mapper(item) {
            if (item === undefined || item === null) {
                return Promise.resolve(null);
            }

            if (item.then) {
                return item;
            }

            if (_.isString(item) && _.startsWith(item, '\\@')) {
                return item.replace(/^\\@/, '@');
            }

            if (_.isString(item) && _.startsWith(item, '@@')) {
                const entity = source.find(item.substring(1));
                if (entity) {
                    return resolve(entity.context).then((entityContext) => {
                        const fullRenderedComponent = source
                            .engine()
                            .render(entity.viewPath, entity.content, entityContext, {
                                self: entity.toJSON(),
                                env: {},
                            });
                        return fullRenderedComponent;
                    });
                }
                Log.warn(`Could not resolve context reference for ${item}`);
                return null;
            }

            if (_.isString(item) && _.startsWith(item, '@')) {
                const parts = item.split('.');
                const handle = parts.shift();
                let entity = source.find(handle);
                if (entity) {
                    entity = self.entity(entity);
                    if (entity._hasResolvedContext) {
                        const context = entity.getContext();
                        if (parts.length) {
                            return _.get(context, parts.join('.'), null);
                        }
                        return context;
                    } else {
                        return resolveEntityContext(entity).then((entityContext) => {
                            const clonedContext = _.cloneDeep(entityContext);
                            if (parts.length) {
                                return _.get(clonedContext, parts.join('.'), null);
                            }
                            return clonedContext;
                        });
                    }
                }
                Log.warn(`Could not resolve context reference for ${item}`);
                return null;
            }

            if (_.isDate(item)) {
                return item.toJSON();
            }

            if (_.isArray(item) || _.isObject(item)) {
                return resolve(item);
            }

            return item;
        }

        return resolve(context).then((ctx) => _.cloneDeep(ctx));
    },
};
