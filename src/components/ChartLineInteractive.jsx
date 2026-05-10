"use client"

import * as React from "react"
import { CartesianGrid, Line, LineChart, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

export const description = "An interactive line chart"

const chartConfig = {
  prediction: {
    label: "Rata-Rata Harga Prediksi",
    color: "var(--chart-2)",
  },
  // desktop: {
  //   label: "Desktop",
  //   color: "var(--chart-1)",
  // },
  // mobile: {
  //   label: "Mobile",
  //   color: "var(--chart-2)",
  // },
} 

// Accept chartData as a prop (defaulting to an empty array to prevent mapping errors)
const ChartLineInteractive = ({ chartData = [] }) => {
  const [activeChart, setActiveChart] = React.useState("prediction")
  console.log('chartData', chartData);
  
  // Added chartData to the dependency array so totals update if props change
  const total = React.useMemo(
    () => ({
      prediction: (chartData.reduce((acc, curr) => acc + (curr.prediction || 0), 0) / chartData.length),
    }),
    [chartData]
  )

  console.log('total', total);

  return (
    <Card className="py-4 sm:py-0 bg-surface-container-low w-full ">
      <CardHeader className="flex flex-col items-stretch border-b p-0! sm:flex-row bg-secondary-container">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 pb-3 sm:pb-0">
          <CardTitle>Grafik Garis Interaktif</CardTitle>
          <CardDescription>
            Menampilkan Hasil Prediksi Harga Kamar Tahun 2027
          </CardDescription>
        </div>
        <div className="flex items-center">
          <div className="h-[100%] min-h-[1em] w-px self-stretch bg-gradient-to-tr from-transparent via-neutral-500 to-transparent opacity-25 dark:via-neutral-400"></div>
          {["prediction"].map((key) => {
            const chart = key
            return (
              <button
                key={chart}
                data-active={activeChart === chart}
                className="flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l sm:border-t-0 sm:border-l sm:px-8 sm:py-6"
                onClick={() => setActiveChart(chart)}
              >
                <span className="text-xs text-on-tertiary-container-low text-muted-foreground">
                  {chartConfig[chart].label}
                </span>
                <span className="text-lg text-on-tertiary-container-low leading-none font-bold sm:text-3xl">
                  {total[key].toLocaleString()}
                </span>
              </button>
            )
          })}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-[150px]"
                  nameKey="prediction"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  }}
                />
              }
            />
            <Line
              dataKey={activeChart}
              type="monotone"
              stroke={`var(--color-${activeChart})`}
              strokeWidth={2}
              dot={false}
              connectNulls={true}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export default ChartLineInteractive