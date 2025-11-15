import Configs from "./configs";
import Home from "./home";
import Investments from "./investments";
import Transactions from "./transactions";

export default [
  {
    name: "Home",               // 🔹 nome da rota (usado internamente no navigator)
    label: "Início",            // 🔹 nome visível na aba
    icon: "home",               // 🔹 nome do ícone (MaterialCommunityIcons)
    component: Home,            // 🔹 componente da tela
  },
  {
    name: "Transactions",
    label: "Transações",
    icon: "cash-multiple",
    component: Transactions,
  },
  {
    name: "Investments",
    label: "Investimentos",
    icon: "line-chart",
    component: Investments,
  },
  {
    name: "Configs",
    label: "Ajustes",
    icon: "cog",
    component: Configs,
  },
];
