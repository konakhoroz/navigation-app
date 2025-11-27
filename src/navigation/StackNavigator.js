import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import TabNavigator from './TabNavigator';

const Stack = createStackNavigator();
const StackNavigator = () => {
return (
<Stack.Navigator
initialRouteName="Home"
screenOptions={{
headerStyle: {
backgroundColor: '#3498db',
},
headerTintColor: '#fff',
headerTitleStyle: {
fontWeight: 'bold',
},
}}>
<Stack.Screen
  name="Home"                 
  component={TabNavigator}    
  options={{ headerShown: false }} 
/>

<Stack.Screen
name="Details"
component={DetailsScreen}
options={({route}) => ({
title: route.params?.itemName || 'Details',
})}
/>
<Stack.Screen
name="Profile"
component={ProfileScreen}
options={{title: 'My Profile'}}
/>
</Stack.Navigator>
);
};
export default StackNavigator;