type Factory<T> = () => T;
declare class Container {
    private bindings;
    private singletons;
    singleton<T>(token: symbol, factory: Factory<T>): void;
    transient<T>(token: symbol, factory: Factory<T>): void;
    get<T>(token: symbol): T;
}
export declare const container: Container;
export {};
//# sourceMappingURL=container.d.ts.map