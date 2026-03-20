import React from 'react';
import { StyleSheet, View, Text, Image, FlatList } from 'react-native';
import skills from './data/skills.json';

export default function App() {
  return (
    <View style={styles.container}>
      
      {/* Avatar */}
      <Image source={require('./assets/avatar.png')} style={styles.avatar} />
      
      {/* Name */}
      <Text style={styles.name}>Ena Hamzic</Text>
      
      {/* Short bio */}
      <Text style={styles.bio}>
        I am a motivated software engineer with a strong foundation in both frontend and backend development. Over the years, I have built web and mobile applications using React, React Native, Node.js, Spring Boot, and PostgreSQL. I enjoy learning new technologies, exploring data-driven solutions, and pushing my skills in AI and data engineering. Passionate about clean code, collaboration, and building applications that make a real difference.
      </Text>
      
      {/* Skills list */}
      <FlatList
        data={skills}
        keyExtractor={(item) => item.skill}
        renderItem={({ item }) => (
          <View style={[styles.skillCard, { backgroundColor: item.color }]}>
            <Text style={styles.skillText}>{item.skill}</Text>
            <Text style={styles.levelText}>{item.level}</Text>
          </View>
        )}
        style={styles.skillsList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 50
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold'
  },
  bio: {
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
    paddingHorizontal: 20
  },
  skillsList: {
    marginTop: 20,
    width: '90%'
  },
  skillCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10
  },
  skillText: {
    fontWeight: 'bold',
    color: '#fff'
  },
  levelText: {
    color: '#fff',
    fontStyle: 'italic'
  }
});