import { Link, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

import { getUserById, users } from "@/data/dummy";

export default function About() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const user = id ? getUserById(id) : users[0];
  const teammates = users.filter((member) => member.id !== user?.id).slice(0, 3);

  if (!user) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-100 px-6">
        <Text className="text-lg font-semibold text-slate-800">
          User not found
        </Text>
        <Link href="/" className="mt-4 text-indigo-600">
          Back to team list
        </Link>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-slate-100">
      <View className="px-4 pb-8 pt-4">
      <View className="items-center rounded-2xl bg-white p-6 shadow-sm">
        <View className="h-20 w-20 items-center justify-center rounded-full bg-indigo-600">
          <Text className="text-2xl font-bold text-white">{user.avatar}</Text>
        </View>
        <Text className="mt-4 text-2xl font-bold text-slate-900">
          {user.name}
        </Text>
        <Text className="mt-1 text-base text-indigo-600">{user.role}</Text>
        <Text className="mt-2 text-sm text-slate-500">{user.location}</Text>
        <Text className="mt-4 text-center text-sm leading-6 text-slate-600">
          {user.bio}
        </Text>
        <Text className="mt-4 text-sm text-slate-400">{user.email}</Text>
      </View>

      <Text className="mb-2 mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Skills
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {user.skills.map((skill) => (
          <View
            key={skill}
            className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5"
          >
            <Text className="text-sm font-medium text-indigo-700">
              {skill}
            </Text>
          </View>
        ))}
      </View>

      <Text className="mb-2 mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Also on the team
      </Text>
      {teammates.map((member) => (
        <Link
          key={member.id}
          href={{ pathname: "/about", params: { id: member.id } }}
          asChild
        >
          <Pressable className="mb-2 flex-row items-center rounded-xl border border-slate-200 bg-white p-3 active:bg-slate-50">
            <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-slate-700">
              <Text className="text-xs font-bold text-white">
                {member.avatar}
              </Text>
            </View>
            <View className="flex-1">
              <Text className="font-medium text-slate-900">{member.name}</Text>
              <Text className="text-sm text-slate-500">{member.role}</Text>
            </View>
          </Pressable>
        </Link>
      ))}

      <Link href="/" asChild>
        <Pressable className="mt-6 items-center rounded-xl bg-indigo-600 py-3 active:bg-indigo-700">
          <Text className="font-semibold text-white">
            ← Back to all members
          </Text>
        </Pressable>
      </Link>
      </View>
    </ScrollView>
  );
}
