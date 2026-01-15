import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';

export default function CustomDrawer(props) {
  const handleLogout = () => {
    props.navigation.replace("Login");
  };

  return (
    <DrawerContentScrollView {...props}>
      
      <DrawerItem 
        label="Home"
        onPress={() => props.navigation.navigate("Home")}
      />

      <DrawerItem 
        label="All Medicines"
        onPress={() => props.navigation.navigate("All Medicines")}
      />

      <DrawerItem 
        label="All Nurses"
        onPress={() => props.navigation.navigate("Nurse")}
      />

      <DrawerItem 
        label="Patient"
        onPress={() => props.navigation.navigate("Patient")}
      />

      <DrawerItem 
        label="Logout"
        onPress={handleLogout}
        style={{ marginTop: 20 }}
      />

    </DrawerContentScrollView>
  );
}
