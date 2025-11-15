import AddTransaction from "./addTransaction";
import Profile from "../../configs/profile";
import Security from "../../configs/security";
import EditTransaction from "./editTransaction";
import Notifications from "../../configs/notifications";
import DetailsInvestments from "../../configs/detailsInvestments";



export default [
    {
        name: "Editar Transação",
        component: EditTransaction,
    },
    {
        name: "Adicionar Transação",
        component: AddTransaction,
    },
    {
        name: "Notificação",
        component: Notifications,
    },
    {
        name: "Perfil",
        component: Profile,
    },
    {
        name: "Segurança",
        component: Security,
    },
    {
        name: "DetailsInvestments",
        component: DetailsInvestments,
    },
]
