import React, { useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  FlatList,
  Alert,
  Keyboard,
} from "react-native";


type Address = {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ddd: string;
};

export default function App() {
  
  const [addressList, setAddressList] = useState<Address[]>([]);
  
  const [cepInput, setCepInput] = useState("");
  const [loading, setLoading] = useState(false);

  
  async function fetchCep() {
    
    const cleanCep = cepInput.replace(/\D/g, "");

    
    if (cleanCep.length !== 8) {
      Alert.alert("Erro", "O CEP deve conter exatamente 8 números.");
      return;
    }

    setLoading(true);
    Keyboard.dismiss(); 

    try {
      
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      const data = await response.json();

      
      if (data.erro) {
        Alert.alert("Não encontrado", "Este CEP não existe na base de dados.");
      } else {
        
        const newAddress: Address = {
          cep: data.cep,
          logradouro: data.logradouro,
          complemento: data.complemento,
          bairro: data.bairro,
          localidade: data.localidade,
          uf: data.uf,
          ddd: data.ddd,
        };

        
        setAddressList(oldList => [newAddress, ...oldList]);
        setCepInput(""); 
      }

    } catch (error) {
      console.error(error);
      Alert.alert("Erro", "Não foi possível conectar. Verifique sua internet.");
    } finally {
      setLoading(false);
    }
  }

  
  function clearHistory() {
    setAddressList([]);
  }

  
  const renderAddressCard = ({ item }: { item: Address }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.logradouro}</Text>
        <Text style={styles.cardCep}>{item.cep}</Text>
      </View>
      
      <Text style={styles.cardBody}>
        Bairro: {item.bairro}
      </Text>
      <Text style={styles.cardBody}>
        {item.localidade} - {item.uf}
      </Text>
      
      {item.complemento ? (
        <Text style={styles.cardFooter}>Comp: {item.complemento}</Text>
      ) : null}
      
      <Text style={styles.dddText}>DDD: {item.ddd}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Buscador de CEP 📍</Text>
      <Text style={styles.subHeader}>ViaCEP API</Text>

      {/* --- Área de Busca --- */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite o CEP (ex: 01001000)"
          value={cepInput}
          onChangeText={setCepInput}
          keyboardType="numeric" 
          maxLength={9} 
        />
        
        <TouchableOpacity 
          style={styles.searchButton} 
          onPress={fetchCep}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>Buscar</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* --- Cabeçalho da Lista e Botão Limpar --- */}
      <View style={styles.listHeaderContainer}>
        <Text style={styles.listTitle}>
          {addressList.length > 0 ? "Histórico de Buscas:" : "Nenhum endereço buscado ainda."}
        </Text>
        {addressList.length > 0 && (
          <TouchableOpacity onPress={clearHistory}>
            <Text style={styles.clearText}>Limpar Lista</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* --- Lista de Endereços (FlatList) --- */}
      <FlatList
        data={addressList}
        keyExtractor={(item, index) => item.cep + index} 
        renderItem={renderAddressCard}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingTop: 50,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#D35400", 
  },
  subHeader: {
    fontSize: 16,
    textAlign: "center",
    color: "#666",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: "#FFF",
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 18,
    borderWidth: 1,
    borderColor: "#DDD",
    marginRight: 10,
  },
  searchButton: {
    backgroundColor: "#D35400",
    width: 80,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  listHeaderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  clearText: {
    color: "#D35400",
    fontWeight: "bold",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderLeftWidth: 5,
    borderLeftColor: "#D35400", 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E50",
    flex: 1, 
    marginRight: 10,
  },
  cardCep: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#D35400",
    backgroundColor: "#FDEBD0",
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 4,
    overflow: "hidden", 
    height: 24,
  },
  cardBody: {
    fontSize: 16,
    color: "#555",
    marginTop: 2,
  },
  cardFooter: {
    marginTop: 8,
    fontSize: 14,
    color: "#777",
    fontStyle: "italic",
  },
  dddText: {
    position: 'absolute',
    bottom: 10,
    right: 15,
    fontSize: 12,
    color: '#CCC',
    fontWeight: '900',
  }
});