/* tslint:disable */
/* eslint-disable */

/**
 * Annual electricity cost ($).
 */
export function annual_cost(server_count: number, watts_per_server: number, pue: number, cost_per_kwh: number): number;

/**
 * Cost per rack unit per month — helps compare density trade-offs.
 */
export function cost_per_ru_month(server_count: number, rack_units_per_server: number, watts_per_server: number, pue: number, cost_per_kwh: number): number;

/**
 * Total power draw adjusted for PUE (Power Usage Effectiveness).
 * PUE accounts for cooling, networking, lighting, etc.
 * A PUE of 1.0 means zero overhead; typical DCs run 1.2–1.6.
 */
export function effective_power_kw(server_count: number, watts_per_server: number, pue: number): number;

/**
 * Monthly electricity cost ($).
 */
export function monthly_cost(server_count: number, watts_per_server: number, pue: number, cost_per_kwh: number): number;

/**
 * Rack utilization as a percentage (0–100+).
 * Values above 100 mean you've exceeded a single 42U rack.
 */
export function rack_utilization(server_count: number, rack_units_per_server: number): number;

/**
 * Number of standard 42U racks required (rounded up).
 */
export function racks_required(server_count: number, rack_units_per_server: number): number;

/**
 * Total power draw in kilowatts.
 */
export function total_power_kw(server_count: number, watts_per_server: number): number;

/**
 * Total rack units consumed.
 */
export function total_rack_units(server_count: number, rack_units_per_server: number): number;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly annual_cost: (a: number, b: number, c: number, d: number) => number;
    readonly cost_per_ru_month: (a: number, b: number, c: number, d: number, e: number) => number;
    readonly effective_power_kw: (a: number, b: number, c: number) => number;
    readonly monthly_cost: (a: number, b: number, c: number, d: number) => number;
    readonly rack_utilization: (a: number, b: number) => number;
    readonly racks_required: (a: number, b: number) => number;
    readonly total_power_kw: (a: number, b: number) => number;
    readonly total_rack_units: (a: number, b: number) => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
