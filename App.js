import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar, 
  Dimensions 
} from 'react-native';

// Get screen dimensions to calculate button size dynamically
const screen = Dimensions.get('window');
const buttonWidth = screen.width / 4;

export default function Calculatrice() {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [lastNumber, setLastNumber] = useState(null);
  const [operation, setOperation] = useState(null);
  const [shouldSetNumber, setShouldSetNumber] = useState(false); // Flag to clear screen on next number press

  // Handle Number Press (0-9 and .)
  const handleNumber = (num) => {
    if (currentNumber === '0' && num !== '.') {
      setCurrentNumber(num);
      return;
    }

    if (shouldSetNumber) {
      setCurrentNumber(num);
      setShouldSetNumber(false);
      return;
    }

    // Prevent multiple decimals
    if (num === '.' && currentNumber.includes('.')) return;

    setCurrentNumber(currentNumber + num);
  };

  // Handle Operations (+, -, *, /)
  const handleInput = (btn) => {
    if (btn === '+' || btn === '-' || btn === '*' || btn === '/') {
      setOperation(btn);
      setLastNumber(currentNumber);
      setShouldSetNumber(true);
    }
    else if (btn === '=') {
      calculate();
    }
    else if (btn === 'AC') {
      clear();
    }
    else if (btn === '%') {
        // Simple percentage logic
        const val = parseFloat(currentNumber);
        setCurrentNumber((val / 100).toString());
    }
  };

  // Perform Calculation
  const calculate = () => {
    if (!operation || !lastNumber) return;

    const current = parseFloat(currentNumber);
    const previous = parseFloat(lastNumber);
    let result = 0;

    switch (operation) {
      case '+': result = previous + current; break;
      case '-': result = previous - current; break;
      case '*': result = previous * current; break;
      case '/': result = previous / current; break;
    }

    // Format result (remove trailing zeros, limit decimals)
    let formatted = parseFloat(result.toFixed(5)).toString();
    
    setCurrentNumber(formatted);
    setOperation(null);
    setLastNumber(null);
    setShouldSetNumber(true);
  };

  const clear = () => {
    setCurrentNumber('0');
    setLastNumber(null);
    setOperation(null);
    setShouldSetNumber(false);
  };

  // Reusable Button Component
  const CalcButton = ({ label, type, span }) => {
    // Determine styles based on button type
    let bgStyle = styles.btnDark;
    let textStyle = styles.textWhite;

    if (type === 'top') {
      bgStyle = styles.btnGrey; // AC, %
      textStyle = styles.textBlack;
    } else if (type === 'right') {
      bgStyle = styles.btnOrange; // Operators
      textStyle = styles.textWhite;
    }

    // Highlight active operator
    if (type === 'right' && operation === label) {
        bgStyle = styles.btnWhite;
        textStyle = styles.textOrange;
    }

    return (
      <TouchableOpacity
        onPress={() => ['+', '-', '*', '/', '=', 'AC', '%'].includes(label) ? handleInput(label) : handleNumber(label)}
        style={[
          styles.button, 
          bgStyle, 
          span === 2 ? styles.btnDouble : null // Handle the wide "0" button
        ]}
        activeOpacity={0.7}
      >
        <Text style={[styles.btnText, textStyle]}>
          {label === '*' ? '×' : label === '/' ? '÷' : label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Display Screen */}
      <View style={styles.displayContainer}>
        <Text 
            style={styles.displayText} 
            numberOfLines={1} 
            adjustsFontSizeToFit
        >
          {currentNumber}
        </Text>
      </View>

      {/* Keypad Grid */}
      <View style={styles.row}>
        <CalcButton label="AC" type="top" />
        <CalcButton label="%" type="top" />
        <CalcButton label="" type="top" /> 
        <CalcButton label="/" type="right" />
      </View>

      <View style={styles.row}>
        <CalcButton label="7" />
        <CalcButton label="8" />
        <CalcButton label="9" />
        <CalcButton label="*" type="right" />
      </View>

      <View style={styles.row}>
        <CalcButton label="4" />
        <CalcButton label="5" />
        <CalcButton label="6" />
        <CalcButton label="-" type="right" />
      </View>

      <View style={styles.row}>
        <CalcButton label="1" />
        <CalcButton label="2" />
        <CalcButton label="3" />
        <CalcButton label="+" type="right" />
      </View>

      <View style={styles.row}>
        <CalcButton label="0" span={2} />
        <CalcButton label="." />
        <CalcButton label="=" type="right" />
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'flex-end',
  },
  displayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
    paddingBottom: 30,
  },
  displayText: {
    color: '#FFFFFF',
    fontSize: 80,
    fontWeight: '200', // Thin elegant font
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 15,
  },
  button: {
    width: buttonWidth - 20, // Dynamic width minus spacing
    height: buttonWidth - 20,
    borderRadius: (buttonWidth - 20) / 2, // Make it a perfect circle
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnDouble: {
    width: (buttonWidth * 2) - 20, // Span two columns
    alignItems: 'flex-start',
    paddingLeft: 30,
    borderRadius: (buttonWidth - 20) / 2, // Keep rounded pill shape
  },
  
  // Color Themes
  btnDark: {
    backgroundColor: '#333333', // Dark Grey (Numbers)
  },
  btnGrey: {
    backgroundColor: '#A5A5A5', // Light Grey (Functions)
  },
  btnOrange: {
    backgroundColor: '#FE9F06', // Classic Prestigious Orange
  },
  btnWhite: {
    backgroundColor: '#FFFFFF', // Active State
  },

  // Text Styles
  btnText: {
    fontSize: 32,
    fontWeight: '500',
  },
  textWhite: {
    color: '#FFF',
  },
  textBlack: {
    color: '#000',
  },
  textOrange: {
    color: '#FE9F06',
  }
});