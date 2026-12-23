/** Sample data for the demos. None of it comes from a real company. */

export const weeklyRevenue = [
  38200, 37100, 39900, 41200, 40100, 43800, 45100, 44200, 47600, 49300, 50900, 53480,
];

export const totalRevenue = weeklyRevenue.reduce((sum, week) => sum + week, 0);

export const revenueRise = Math.round((weeklyRevenue[11] / weeklyRevenue[0] - 1) * 100);

export const plans = [
  { name: "Team", share: 0.46, oldColour: "#00f" },
  { name: "Business", share: 0.29, oldColour: "#f00" },
  { name: "Starter", share: 0.17, oldColour: "#0c0" },
  { name: "Add-ons", share: 0.08, oldColour: "#ff0" },
];

export const formatMoney = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`;

export type Order = {
  id: number;
  customer: string;
  city: string;
  status: string;
  amount: string;
  searchText: string;
};

const firstWords = [
  "Northwind",
  "Harbor",
  "Juniper",
  "Copper",
  "Lantern",
  "Meridian",
  "Willow",
  "Granite",
  "Saffron",
  "Atlas",
  "Orchid",
  "Beacon",
];
const lastWords = [
  "Foods",
  "Supply",
  "Studio",
  "Clinics",
  "Freight",
  "Books",
  "Labs",
  "Hotels",
  "Outdoor",
  "Dental",
];
const cities = [
  "Austin",
  "Denver",
  "Boston",
  "Seattle",
  "Chicago",
  "Portland",
  "Atlanta",
  "San Diego",
];
const statuses = ["Paid", "Pending", "Overdue", "Refunded"];

/** Seeded, so the server and the browser build the same orders. */
export function createOrders(count: number): Order[] {
  let seed = 7;
  const next = (max: number) => {
    seed = (seed * 16807) % 2147483647;
    return seed % max;
  };

  return Array.from({ length: count }, (_, id) => {
    const customer = `${firstWords[next(firstWords.length)]} ${lastWords[next(lastWords.length)]}`;
    const city = cities[next(cities.length)];
    const status = statuses[next(statuses.length)];
    const amount = formatMoney(80 + next(9200));
    return {
      id,
      customer,
      city,
      status,
      amount,
      searchText: `${customer} ${city} ${status} ${amount}`.toLowerCase(),
    };
  });
}
