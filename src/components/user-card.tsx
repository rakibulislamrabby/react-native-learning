import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

import type { User } from "@/data/dummy";

type UserCardProps = {
  user: User;
};

export function UserCard({ user }: UserCardProps) {
  return (
    <Link href={{ pathname: "/about", params: { id: user.id } }} asChild>
      <Pressable className="mb-3 rounded-2xl border border-slate-200 bg-white p-4 active:bg-slate-50">
        <View className="flex-row items-center gap-3">
          <View className="h-12 w-12 items-center justify-center rounded-full bg-indigo-600">
            <Text className="text-sm font-bold text-white">{user.avatar}</Text>
          </View>
          <View className="flex-1">
            <Text className="text-base font-semibold text-slate-900">
              {user.name}
            </Text>
            <Text className="text-sm text-slate-500">{user.role}</Text>
            <Text className="mt-1 text-xs text-slate-400">{user.location}</Text>
          </View>
          <Text className="text-lg text-indigo-500">→</Text>
        </View>
        <View className="mt-3 flex-row flex-wrap gap-2">
          {user.skills.slice(0, 3).map((skill) => (
            <View
              key={skill}
              className="rounded-full bg-indigo-50 px-2.5 py-1"
            >
              <Text className="text-xs font-medium text-indigo-700">
                {skill}
              </Text>
            </View>
          ))}
        </View>
      </Pressable>
    </Link>
  );
}
