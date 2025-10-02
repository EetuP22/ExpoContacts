import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Button } from 'react-native';
import * as Contacts from 'expo-contacts';
import { useState } from 'react';

export default function App() {

const [ contacts, setContacts ] = useState([]);

const getContacts = async () => {
  const { status } = await Contacts.requestPermissionsAsync();
  if (status === 'granted') {
    const { data } = await Contacts.getContactsAsync({
      fields: [Contacts.Fields.PhoneNumbers],
    });

    if (data.length > 0) {
      const formatted = data.map(c => ({
        id: c.id,
        name: c.name,
        phone: c.phoneNumbers && c.phoneNumbers.length > 0 ? c.phoneNumbers[0].number : 'No number'
      }));
      setContacts(formatted);
    }
  }
};


  return (
    <View style={styles.container}>
      <FlatList
      data = {contacts}
      keyExtractor = {item => item.id}
      renderItem = {({item}) => (
        <Text style={styles.contact}>
          {item.name}: {item.phone}
        </Text>
      )}
      
      />
      <View style={styles.button}>
        <Button title = "Get Contacts" onPress={getContacts} />
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contact: {
    fontSize: 18,
    marginVertical: 5,
    marginLeft: 10,
  },
  button: {
    margin: 30,
  }
});
