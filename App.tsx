import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import PowerUsage from './components/PowerUsage';
import AiRecommendation from './components/AiRecommendation';
import Rewards from './components/Rewards';
import { UserProvider } from './context/UserContext';
import Appliance from './components/Appliance';
import ConnectAppliance from './components/ConnectAppliance';
import MostConsumption from './components/MostConsumption';
import EducateUser from './components/EducateUser';

export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Signup: undefined;
  PowerUsage: undefined;
  AiRecommendation: { voltage: number };
  Rewards: undefined;
  Appliance: undefined;
  ConnectAppliance: undefined;
  MostConsumption: undefined;
  EducateUser : undefined;

};

const Stack = createStackNavigator<RootStackParamList>();

function App() {
  return (
    <UserProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Signup" component={Signup} />
          <Stack.Screen name="PowerUsage" component={PowerUsage} />
          <Stack.Screen name="AiRecommendation" component={AiRecommendation} />
          <Stack.Screen name="Rewards" component={Rewards} />
          <Stack.Screen name="Appliance" component={Appliance} />
          <Stack.Screen name="ConnectAppliance" component={ConnectAppliance} />
          <Stack.Screen name="MostConsumption" component={MostConsumption} />
          <Stack.Screen name="EducateUser" component={EducateUser} />
        </Stack.Navigator>
      </NavigationContainer>
    </UserProvider>
  );
}

export default App;