'use client';

import { Pie, PieChart, Tooltip } from 'recharts';
import styles from './script.module.css';

const chartData = [
  { name: 'A', value: 120, fill: '#f66f71ff' },
 
];

const CHART_WIDTH = 400;
const CHART_HEIGHT = 400;
const CX = 170;
const CY = 200;
const INNER_RADIUS = 100;
const OUTER_RADIUS = 170;

const NEEDLE_BASE_RADIUS_PX = 6;
const NEEDLE_COLOR = '#9a9a91ff';

const Needle = ({
  cx = CX,
  cy = CY,
  midAngle = 180,
  innerRadius = INNER_RADIUS,
  outerRadius = OUTER_RADIUS,
}) => {
  const needleLength = innerRadius + (outerRadius - innerRadius) / 2;

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={NEEDLE_BASE_RADIUS_PX}
        fill={NEEDLE_COLOR}
        stroke="none"
      />
      <path
        d={`M${cx},${cy}l${needleLength},0`}
        strokeWidth={3}
        stroke={NEEDLE_COLOR}
        fill={NEEDLE_COLOR}
        style={{
          transform: `rotate(-${midAngle}deg)`,
          transformOrigin: `${cx}px ${cy}px`,
        }}
      />
    </g>
  );
};

const HalfPie = ({ isAnimationActive = true }) => (
  <Pie
    isAnimationActive={isAnimationActive}
    stroke="none"
    dataKey="value"
    startAngle={180}
    endAngle={0}
    data={chartData}
    cx={CX}
    cy={CY}
    innerRadius={INNER_RADIUS}
    outerRadius={OUTER_RADIUS}
  />
);

export default function PieChartWithNeedle({
  isAnimationActive = true,
  needleAngle = 110, 
}) {
  return (
    <div className={styles.chartWrapper}>
        <h2>Monthly revenue</h2>
      <PieChart
        width={CHART_WIDTH}
        height={CHART_HEIGHT}
        style={{ margin: '0 auto' }}
      >
        <HalfPie isAnimationActive={isAnimationActive} />
        <Tooltip />
        <Needle
          cx={CX}
          cy={CY}
          midAngle={needleAngle}
          innerRadius={INNER_RADIUS}
          outerRadius={OUTER_RADIUS}
        />
      </PieChart>
       <div className={styles.cost}>
       <p>+8.02 from last month</p>
     </div>
     <div className={styles.des}>
       <p>great progress!🎉</p>
       <p>Our acchievement increased by ₹100000.00;</p>
       <p>lets reach 100% next month </p>
     </div>
     <div className={styles.card}>
     <p className={styles.target}> target <span>₹100000</span></p> 
      <p className={styles.revenue}> revenue <span>₹92998</span></p> 
     </div>
   </div>

  );
}
