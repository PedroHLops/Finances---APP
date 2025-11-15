import React, { createElement } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Icon } from "react-native-paper";

import publicScreens from "./modules/auth";
import privateScreens from "./modules/screens/(tabs)";
import privateStacksScreens from "./modules/screens/(stacks)";
import Layout from "./modules/screens/_layout";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/* ────────────────────────────────────────────────
   🔹 Stack interno para cada aba privada
   ──────────────────────────────────────────────── */
function createPrivateStack(Component: React.ComponentType<any>): React.FC {
  const InnerStack = createNativeStackNavigator();

  return function StackWrapper() {
    return (
      <InnerStack.Navigator screenOptions={{ headerShown: false }}>
        <InnerStack.Screen
          name="Main"
          children={(props) => (
            <Layout>{createElement(Component, props)}</Layout>
          )}
        />
      </InnerStack.Navigator>
    );
  };
}

/* ────────────────────────────────────────────────
   🔹 Tabs das telas privadas (cada aba tem seu Stack)
   ──────────────────────────────────────────────── */
function PrivateTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "purple",
        tabBarInactiveTintColor: "#999",
      }}
    >
      {privateScreens.map(({ name, label, icon, component: Component }) => {
        const StackScreen = createPrivateStack(Component);
        return (
          <Tab.Screen
            key={name}
            name={name}
            component={StackScreen}
            options={{
              title: label,
              tabBarIcon: ({ color, size }) => (
                <Icon source={icon} color={color} size={size} />
              ),
            }}
          />
        );
      })}
    </Tab.Navigator>
  );
}

/* ────────────────────────────────────────────────
   🔹 Stack das telas internas (fora das tabs)
   ──────────────────────────────────────────────── */
function PrivateStacks() {
  const InnerStack = createNativeStackNavigator();

  return (
    <InnerStack.Navigator screenOptions={{ headerShown: true }}>
      {privateStacksScreens.map(({ name, component: Component }) => (
        <InnerStack.Screen
          key={name}
          name={name}
          children={(props) => (
            <Layout>{createElement(Component, props)}</Layout>
          )}
        />
      ))}
    </InnerStack.Navigator>
  );
}

/* ────────────────────────────────────────────────
   🔹 Stack principal (público + privado)
   ──────────────────────────────────────────────── */
export default function AppRoutes() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* 🔹 Telas públicas */}
        {Object.entries(publicScreens).map(([name, Component]) => (
          <Stack.Screen key={name} name={name} component={Component} />
        ))}

        {/* 🔹 Área privada */}
        <Stack.Screen name="PrivateTabs" component={PrivateTabs} />

        {/* 🔹 Stack adicional das telas internas */}
        <Stack.Screen name="PrivateStacks" component={PrivateStacks} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
