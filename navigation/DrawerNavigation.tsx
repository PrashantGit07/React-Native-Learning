import { createDrawerNavigator } from "@react-navigation/drawer"
import DrawHome from "../DrawerNavScreens/DrawHome"
import DrawDashboard from "../DrawerNavScreens/DrawDashboard"
import DrawSettings from "../DrawerNavScreens/DrawSettings"

export type DrawerNavList = {
    DrawHome: undefined,
    DrawDashboard: undefined,
    DrawSettings: undefined
}

const Drawer = createDrawerNavigator<DrawerNavList>()


export default function DrawerNavigator() {
    return (
        <Drawer.Navigator
            screenOptions={
                {
                    headerShown: true,
                    headerStyle: {
                        backgroundColor: '#fff'
                    },
                    headerTintColor: '#fff',
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                }
            }>
            <Drawer.Screen name="DrawHome" component={DrawHome} />
            <Drawer.Screen name="DrawDashboard" component={DrawDashboard} />
            <Drawer.Screen name="DrawSettings" component={DrawSettings} />
        </Drawer.Navigator>
    )
}