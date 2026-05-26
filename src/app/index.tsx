import { FlatList, Text, View } from "react-native";

import { StatCard } from "@/components/stat-card";
import { UserCard } from "@/components/user-card";
import { appInfo, stats, users } from "@/data/dummy";

export default function Index() {
  return (
    <View className="flex-1 bg-slate-100">
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        className="px-4"
        contentContainerStyle={{ paddingBottom: 32, paddingTop: 16 }}
        ListHeaderComponent={
          <View className="mb-4">
            <Text className="text-2xl font-bold text-slate-900">
              {appInfo.title}
            </Text>
            <Text className="mt-1 text-sm text-slate-500">
              {appInfo.tagline}
            </Text>
            <View className="mt-4 flex-row gap-3">
              {stats.map((stat) => (
                <StatCard key={stat.label} stat={stat} />
              ))}
            </View>
            <Text className="mb-2 mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Team members
            </Text>
          </View>
        }
        renderItem={({ item }) => <UserCard user={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
