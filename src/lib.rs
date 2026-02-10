use wasm_bindgen::prelude::*;

// ─── Rack constants ───────────────────────────────────────────
const STANDARD_RACK_UNITS: f64 = 42.0;
const HOURS_PER_MONTH: f64 = 730.0; // average
const MONTHS_PER_YEAR: f64 = 12.0;

// ─── Core calculations ───────────────────────────────────────

/// Total rack units consumed.
#[wasm_bindgen]
pub fn total_rack_units(server_count: f64, rack_units_per_server: f64) -> f64 {
    server_count * rack_units_per_server
}

/// Rack utilization as a percentage (0–100+).
/// Values above 100 mean you've exceeded a single 42U rack.
#[wasm_bindgen]
pub fn rack_utilization(server_count: f64, rack_units_per_server: f64) -> f64 {
    (total_rack_units(server_count, rack_units_per_server) / STANDARD_RACK_UNITS) * 100.0
}

/// Number of standard 42U racks required (rounded up).
#[wasm_bindgen]
pub fn racks_required(server_count: f64, rack_units_per_server: f64) -> f64 {
    (total_rack_units(server_count, rack_units_per_server) / STANDARD_RACK_UNITS).ceil()
}

/// Total power draw in kilowatts.
#[wasm_bindgen]
pub fn total_power_kw(server_count: f64, watts_per_server: f64) -> f64 {
    (server_count * watts_per_server) / 1000.0
}

/// Total power draw adjusted for PUE (Power Usage Effectiveness).
/// PUE accounts for cooling, networking, lighting, etc.
/// A PUE of 1.0 means zero overhead; typical DCs run 1.2–1.6.
#[wasm_bindgen]
pub fn effective_power_kw(server_count: f64, watts_per_server: f64, pue: f64) -> f64 {
    total_power_kw(server_count, watts_per_server) * pue
}

/// Monthly electricity cost ($).
#[wasm_bindgen]
pub fn monthly_cost(server_count: f64, watts_per_server: f64, pue: f64, cost_per_kwh: f64) -> f64 {
    effective_power_kw(server_count, watts_per_server, pue) * HOURS_PER_MONTH * cost_per_kwh
}

/// Annual electricity cost ($).
#[wasm_bindgen]
pub fn annual_cost(server_count: f64, watts_per_server: f64, pue: f64, cost_per_kwh: f64) -> f64 {
    monthly_cost(server_count, watts_per_server, pue, cost_per_kwh) * MONTHS_PER_YEAR
}

/// Cost per rack unit per month — helps compare density trade-offs.
#[wasm_bindgen]
pub fn cost_per_ru_month(
    server_count: f64,
    rack_units_per_server: f64,
    watts_per_server: f64,
    pue: f64,
    cost_per_kwh: f64,
) -> f64 {
    let ru = total_rack_units(server_count, rack_units_per_server);
    if ru == 0.0 {
        return 0.0;
    }
    monthly_cost(server_count, watts_per_server, pue, cost_per_kwh) / ru
}

// ─── Tests ────────────────────────────────────────────────────

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn ten_servers_at_2u() {
        assert!((total_rack_units(10.0, 2.0) - 20.0).abs() < f64::EPSILON);
        assert!((racks_required(10.0, 2.0) - 1.0).abs() < f64::EPSILON);
    }

    #[test]
    fn utilization_half_rack() {
        // 21U out of 42U = 50%
        let util = rack_utilization(7.0, 3.0);
        assert!((util - 50.0).abs() < f64::EPSILON);
    }

    #[test]
    fn power_draw() {
        // 10 servers × 500W = 5 kW
        assert!((total_power_kw(10.0, 500.0) - 5.0).abs() < f64::EPSILON);
    }

    #[test]
    fn pue_multiplier() {
        // 5 kW × 1.2 PUE = 6 kW effective
        assert!((effective_power_kw(10.0, 500.0, 1.2) - 6.0).abs() < f64::EPSILON);
    }

    #[test]
    fn monthly_cost_check() {
        // 6 kW × 730 h × $0.10/kWh = $438
        let cost = monthly_cost(10.0, 500.0, 1.2, 0.10);
        assert!((cost - 438.0).abs() < 0.01);
    }

    #[test]
    fn annual_cost_check() {
        let cost = annual_cost(10.0, 500.0, 1.2, 0.10);
        assert!((cost - 5256.0).abs() < 0.01);
    }
}
