import { Text, View } from "react-native";

import type { Stat } from "@/data/dummy";

type StatCardProps = {
  stat: Stat;
};

export function StatCard({ stat }: StatCardProps) {
  return (
    <View className="flex-1 rounded-xl bg-white px-3 py-4 shadow-sm">
      <Text className="text-2xl font-bold text-indigo-600">{stat.value}</Text>
      <Text className="mt-1 text-xs text-slate-500">{stat.label}</Text>
    </View>
  );
}
