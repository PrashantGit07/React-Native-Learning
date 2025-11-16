import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import BottomHome from "../BottomNavScreens/BottomHome";
import BottomDashboard from "../BottomNavScreens/BottomDashboard";
import BottomSettings from "../BottomNavScreens/BottomSettings";


export type BottomParamList = {
    BottomHome: undefined;
    BottomDashboard: undefined;
    BottomSettings: undefined;
}

const Tab = createBottomTabNavigator<BottomParamList>();

export default function BottomNavigator() {
    return (
        <Tab.Navigator screenOptions={{ headerShown: false }}>
            <Tab.Screen name="BottomHome" component={BottomHome}></Tab.Screen>
            <Tab.Screen name="BottomDashboard" component={BottomDashboard} />
            <Tab.Screen name="BottomSettings" component={BottomSettings} />
        </Tab.Navigator>
    )
}