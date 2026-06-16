type Factory<T> = () => T;

class Container {
    private bindings = new Map<symbol, Factory<any>>();
    private singletons = new Map<symbol, any>();
    
    singleton<T>(token: symbol, factory: Factory<T>): void {
        this.bindings.set(token, () => {
            if (!this.singletons.has(token)) {
                this.singletons.set(token, factory());
            }
            return this.singletons.get(token);
        });
    }
    
    transient<T>(token: symbol, factory: Factory<T>): void {
        this.bindings.set(token, factory);
    }

    get<T>(token: symbol): T {
        const factory = this.bindings.get(token);
        if (!factory) throw new Error(`No binding: ${String(token)}`);
        return factory();
    }
}

export const container = new Container();