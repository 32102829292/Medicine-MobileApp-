import { createDrawerNavigator } from '@react-navigation/drawer';
import DashboardScreen from '../screens/DashboardScreen';
import MedicineScreen from '../screens/MedicineScreen';
import NurseScreen from '../screens/NurseScreen';
import CustomDrawer from './CustomDrawer';
import PatientScreen from '../screens/PatientScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator drawerContent={(props) => <CustomDrawer {...props} />}>
      <Drawer.Screen name="Home" component={DashboardScreen} />
      <Drawer.Screen name="All Medicines" component={MedicineScreen} />
      <Drawer.Screen name="Nurse" component={NurseScreen} />
      <Drawer.Screen name="Patient" component={PatientScreen} />
    </Drawer.Navigator>
  );
}
