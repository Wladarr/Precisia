type CalcParams = {
  barrelLength: string;
  cuttingStep: string;
  cal: string;
  opticsH: string;
  drag: string;
  startSpeed: string;
  G1C: string;
  G7C: string;
  mass: string;
  windSpeed: string;
  windDirection: string;
  distance: string;
  temperature: string;
  humidity: string;
  pressure: string;
};
export function calculateResults(params: CalcParams) {
  const {
    barrelLength,
    cuttingStep,
    cal,
    opticsH,
    drag,
    startSpeed,
    G1C,
    G7C,
    mass,
    windSpeed,
    windDirection,
    distance,
    temperature,
    humidity,
    pressure,
  } = params;

  const Barrel_Length = Number(barrelLength);
  const Cutting_Step = Number(cuttingStep);
  //   const Drag = Number(drag);
  const Cal = Number(cal);
  const OpticsH = Number(opticsH) / 1000; //mm to m
  const Start_Speed = Number(startSpeed);
  const Drag_Coeff = drag === "G7" ? Number(G7C) * 1000 : Number(G1C) * 1000; //to create koefficient
  const Mass = Number(mass) * 0.00006479891; //grains to kilograms
  const Wind_Speed = Number(windSpeed);
  const Wind_Direction = Number(windDirection);
  const Distance = Number(distance);
  const Temperature = Number(temperature);
  const Humidity = Number(humidity) / 100; // % to 0-1
  const Pressure = Number(pressure) * 100; // hPa to Pa

  // 4. Обрахунок (приклад формули)
  let TK = Temperature + 273.15;
  let Cd = 0.3;
  let g = 9.81;
  let dt = 0.001;
  let pSat = 610.94 * Math.exp((17.625 * Temperature) / (Temperature + 243.04)); //saturated pressure
  let pv = Humidity * pSat; //partial pressure
  let density = (Pressure - pv) / (287.05 * TK) + pv / (461.5 * TK); //air density
  let radius = 7.82 / 2000; //7.82 could be changed by cal
  let A = Math.PI * radius * radius;
  let kRes = 0.5 * ((density * Cd * A) / Mass); //resistance koeff
  let windAlpha = ((Wind_Direction - 180) * Math.PI) / 180; // кут вітру від осі стрільби
  let winds = {
    wx: Wind_Speed * Math.cos(windAlpha),
    wy: 0,
    wz: Wind_Speed * Math.sin(windAlpha),
  };

  // початковий стан
  let coords = {
    x: 0,
    y: 0,
    z: 0,
  };
  let speeds = {
    vx: Start_Speed,
    vy: 0,
    vz: 0,
  };

  let t = 0;

  while (coords.x < Distance - 100) {
    // викликаємо метод Рунге-Кутта доти, доки х кулі і дистанція не співпадуть, пристрілка гвинтівки на 100м
    const result = RungeKutta(
      coords.x,
      coords.y,
      coords.z,
      speeds.vx,
      speeds.vy,
      speeds.vz,
      winds.wx,
      winds.wy,
      winds.wz,
      kRes,
      g,
      dt,
    );

    coords.x = result.x;
    coords.y = result.y;
    coords.z = result.z;

    speeds.vx = result.vx;
    speeds.vy = result.vy;
    speeds.vz = result.vz;

    t += dt;
  }

  if (coords.x === 0) {
    //переводимо в МРАД
    return {
      verticalMRAD: 0,
      horizontalMRAD: 0,
    };
  }

  const verticalMRAD = -(coords.y / coords.x) * 1000;
  const horizontalMRAD = (coords.z / coords.x) * 1000;

  return {
    verticalMRAD,
    horizontalMRAD,
  };
}

function RungeKutta(
  //тут сам хз, просто шось до чогось додається і множиться по дофіга розумному алгоритму
  //умні дяді кажуть "так нада", я їх слухаю
  x: number,
  y: number,
  z: number,
  vx: number,
  vy: number,
  vz: number,
  wx: number,
  wy: number,
  wz: number,
  kRes: number,
  g: number,
  dt: number,
) {
  // k1
  let xrel = vx - wx;
  let yrel = vy - wy;
  let zrel = vz - wz;

  let vMod = Math.sqrt(xrel * xrel + yrel * yrel + zrel * zrel);

  let ax = -kRes * vMod * xrel;
  let ay = -g - kRes * vMod * yrel;
  let az = -kRes * vMod * zrel;

  let k1x = vx;
  let k1y = vy;
  let k1z = vz;

  let k1vx = ax;
  let k1vy = ay;
  let k1vz = az;

  // k2
  let vx2 = vx + (k1vx * dt) / 2;
  let vy2 = vy + (k1vy * dt) / 2;
  let vz2 = vz + (k1vz * dt) / 2;

  xrel = vx2 - wx;
  yrel = vy2 - wy;
  zrel = vz2 - wz;

  vMod = Math.sqrt(xrel * xrel + yrel * yrel + zrel * zrel);

  ax = -kRes * vMod * xrel;
  ay = -g - kRes * vMod * yrel;
  az = -kRes * vMod * zrel;

  let k2x = vx2;
  let k2y = vy2;
  let k2z = vz2;

  let k2vx = ax;
  let k2vy = ay;
  let k2vz = az;

  //k3
  let vx3 = vx + (k2vx * dt) / 2;
  let vy3 = vy + (k2vy * dt) / 2;
  let vz3 = vz + (k2vz * dt) / 2;

  xrel = vx3 - wx;
  yrel = vy3 - wy;
  zrel = vz3 - wz;

  vMod = Math.sqrt(xrel * xrel + yrel * yrel + zrel * zrel);

  ax = -kRes * vMod * xrel;
  ay = -g - kRes * vMod * yrel;
  az = -kRes * vMod * zrel;

  let k3x = vx3;
  let k3y = vy3;
  let k3z = vz3;

  let k3vx = ax;
  let k3vy = ay;
  let k3vz = az;

  //k4
  let vx4 = vx + k3vx * dt;
  let vy4 = vy + k3vy * dt;
  let vz4 = vz + k3vz * dt;

  xrel = vx4 - wx;
  yrel = vy4 - wy;
  zrel = vz4 - wz;

  vMod = Math.sqrt(xrel * xrel + yrel * yrel + zrel * zrel);

  ax = -kRes * vMod * xrel;
  ay = -g - kRes * vMod * yrel;
  az = -kRes * vMod * zrel;

  let k4x = vx4;
  let k4y = vy4;
  let k4z = vz4;

  let k4vx = ax;
  let k4vy = ay;
  let k4vz = az;

  return {
    x: x + (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x),
    y: y + (dt / 6) * (k1y + 2 * k2y + 2 * k3y + k4y),
    z: z + (dt / 6) * (k1z + 2 * k2z + 2 * k3z + k4z),

    vx: vx + (dt / 6) * (k1vx + 2 * k2vx + 2 * k3vx + k4vx),
    vy: vy + (dt / 6) * (k1vy + 2 * k2vy + 2 * k3vy + k4vy),
    vz: vz + (dt / 6) * (k1vz + 2 * k2vz + 2 * k3vz + k4vz),
  };
}
