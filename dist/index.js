import { forgeTypedValthera, ValtheraClass } from "@wxn0brp/db-core";
import { AdapterGed } from "./adapter.js";
export function createGedValthera(file) {
    const adapter = new AdapterGed(file);
    return forgeTypedValthera(new ValtheraClass({
        adapter,
    }));
}
export * from "./adapter.js";
export * from "./types.js";
export const DYNAMIC = {
    def: (file) => new AdapterGed(file),
};
