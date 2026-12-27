/**
 * A place on the celestial sphere measured from the ecliptic, the Sun's yearly path.
 */
export interface ToEclipticReturn {
  /** Ecliptic longitude in degrees, 0 to 360, counted eastward from the March equinox. */
  lonDeg: number
  /** Ecliptic latitude in degrees, positive to the north of the ecliptic. */
  latDeg: number
}
