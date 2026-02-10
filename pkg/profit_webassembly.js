/* @ts-self-types="./profit_webassembly.d.ts" */

/**
 * Annual electricity cost ($).
 * @param {number} server_count
 * @param {number} watts_per_server
 * @param {number} pue
 * @param {number} cost_per_kwh
 * @returns {number}
 */
export function annual_cost(server_count, watts_per_server, pue, cost_per_kwh) {
    const ret = wasm.annual_cost(server_count, watts_per_server, pue, cost_per_kwh);
    return ret;
}

/**
 * Cost per rack unit per month — helps compare density trade-offs.
 * @param {number} server_count
 * @param {number} rack_units_per_server
 * @param {number} watts_per_server
 * @param {number} pue
 * @param {number} cost_per_kwh
 * @returns {number}
 */
export function cost_per_ru_month(server_count, rack_units_per_server, watts_per_server, pue, cost_per_kwh) {
    const ret = wasm.cost_per_ru_month(server_count, rack_units_per_server, watts_per_server, pue, cost_per_kwh);
    return ret;
}

/**
 * Total power draw adjusted for PUE (Power Usage Effectiveness).
 * PUE accounts for cooling, networking, lighting, etc.
 * A PUE of 1.0 means zero overhead; typical DCs run 1.2–1.6.
 * @param {number} server_count
 * @param {number} watts_per_server
 * @param {number} pue
 * @returns {number}
 */
export function effective_power_kw(server_count, watts_per_server, pue) {
    const ret = wasm.effective_power_kw(server_count, watts_per_server, pue);
    return ret;
}

/**
 * Monthly electricity cost ($).
 * @param {number} server_count
 * @param {number} watts_per_server
 * @param {number} pue
 * @param {number} cost_per_kwh
 * @returns {number}
 */
export function monthly_cost(server_count, watts_per_server, pue, cost_per_kwh) {
    const ret = wasm.monthly_cost(server_count, watts_per_server, pue, cost_per_kwh);
    return ret;
}

/**
 * Rack utilization as a percentage (0–100+).
 * Values above 100 mean you've exceeded a single 42U rack.
 * @param {number} server_count
 * @param {number} rack_units_per_server
 * @returns {number}
 */
export function rack_utilization(server_count, rack_units_per_server) {
    const ret = wasm.rack_utilization(server_count, rack_units_per_server);
    return ret;
}

/**
 * Number of standard 42U racks required (rounded up).
 * @param {number} server_count
 * @param {number} rack_units_per_server
 * @returns {number}
 */
export function racks_required(server_count, rack_units_per_server) {
    const ret = wasm.racks_required(server_count, rack_units_per_server);
    return ret;
}

/**
 * Total power draw in kilowatts.
 * @param {number} server_count
 * @param {number} watts_per_server
 * @returns {number}
 */
export function total_power_kw(server_count, watts_per_server) {
    const ret = wasm.total_power_kw(server_count, watts_per_server);
    return ret;
}

/**
 * Total rack units consumed.
 * @param {number} server_count
 * @param {number} rack_units_per_server
 * @returns {number}
 */
export function total_rack_units(server_count, rack_units_per_server) {
    const ret = wasm.total_rack_units(server_count, rack_units_per_server);
    return ret;
}

function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            const offset = table.grow(4);
            table.set(0, undefined);
            table.set(offset + 0, undefined);
            table.set(offset + 1, null);
            table.set(offset + 2, true);
            table.set(offset + 3, false);
        },
    };
    return {
        __proto__: null,
        "./profit_webassembly_bg.js": import0,
    };
}

let wasmModule, wasm;
function __wbg_finalize_init(instance, module) {
    wasm = instance.exports;
    wasmModule = module;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = module.ok && expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;


    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('profit_webassembly_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
