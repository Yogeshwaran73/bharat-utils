import { byVehicleCode } from "./data/states";
import { compact } from "./internal/text";

/** The parts of a vehicle registration number.
 * @category Places */
export type ParsedVehicleNumber =
  | {
      type: "state";
      number: string;
      stateCode: string;
      state: string;
      rtoCode: string;
      /** Letters after the RTO code. Can be empty on older plates. */
      series: string;
      serial: string;
    }
  | {
      /** Bharat (BH) series, not tied to a state. */
      type: "bharat";
      number: string;
      /** Year of registration, e.g. 2022 for "22BH…". */
      year: number;
      serial: string;
      series: string;
    };

/**
 * Parses a registration number written with or without spaces and hyphens.
 * State plates must start with a known state code.
 *
 * @example
 *   parseVehicleNumber("KA-01-MJ-5678")
 *   // { type: "state", number: "KA01MJ5678", stateCode: "KA", state: "Karnataka",
 *   //   rtoCode: "01", series: "MJ", serial: "5678" }
 *
 *   parseVehicleNumber("22 BH 1234 AB")
 *   // { type: "bharat", number: "22BH1234AB", year: 2022, serial: "1234", series: "AB" }
 * @category Places
 */
export function parseVehicleNumber(value: string): ParsedVehicleNumber | null {
  const number = compact(value);
  if (!number) return null;

  const bh = /^(\d{2})BH(\d{4})([A-Z]{1,2})$/.exec(number);
  if (bh) {
    return { type: "bharat", number, year: 2000 + Number(bh[1]), serial: bh[2], series: bh[3] };
  }

  const plate = /^([A-Z]{2})(\d{1,2})([A-Z]{0,3})(\d{4})$/.exec(number);
  const state = plate && byVehicleCode.get(plate[1]);
  if (!plate || !state) return null;

  return {
    type: "state",
    number,
    stateCode: plate[1],
    state: state.name,
    rtoCode: plate[2].padStart(2, "0"),
    series: plate[3],
    serial: plate[4],
  };
}
