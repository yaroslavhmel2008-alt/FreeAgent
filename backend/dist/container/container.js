"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.container = void 0;
class Container {
    constructor() {
        this.bindings = new Map();
        this.singletons = new Map();
    }
    singleton(token, factory) {
        this.bindings.set(token, () => {
            if (!this.singletons.has(token)) {
                this.singletons.set(token, factory());
            }
            return this.singletons.get(token);
        });
    }
    transient(token, factory) {
        this.bindings.set(token, factory);
    }
    get(token) {
        const factory = this.bindings.get(token);
        if (!factory)
            throw new Error(`No binding: ${String(token)}`);
        return factory();
    }
}
exports.container = new Container();
//# sourceMappingURL=container.js.map