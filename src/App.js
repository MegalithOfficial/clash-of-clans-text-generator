import React, { useState, useRef } from 'react';
import { Box, Textarea, Button, Flex, Wrap, WrapItem, Text, Heading, Icon, Input, Container, VStack } from '@chakra-ui/react';
import ColoredTextRenderer from "./ColoredTextRenderer"
import { FaGithub } from 'react-icons/fa';
import { ChromePicker } from 'react-color';

function App() {
  const [inputText, setInputText] = useState('');
  const textAreaRef = useRef(null);
  const [color, setColor] = useState('#000000');
  const [showColorPicker, setShowColorPicker] = useState(false);

  const handleInputChange = (event) => {
    const inputColor = event.target.value;
    if (/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(inputColor)) {
      setColor(inputColor);
    }
  };

  const handleColorPickerChange = (newColor) => {
    setColor(newColor.hex);
  };

  const handleColorBoxClick = () => {
    setShowColorPicker(!showColorPicker);
  };

  const handleAddColor = () => {
    // Insert the color code into the input text
    const colorCode = color.substring(1); // Remove the '#' character
    insertColorCode(colorCode);
  };

  const handleColorPickerBlur = (event) => {
    // Close color picker when it loses focus
    setShowColorPicker(false);
  };


  const handleInputTextChange = (event) => {
    setInputText(event.target.value);
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(inputText);
  };

  const handleReset = () => {
    setInputText('');
  };

  const insertColorCode = (colorCode) => {
    const textArea = textAreaRef.current;
    const startPos = textArea.selectionStart;

    const newCursorPosition = startPos + colorCode.length + 3;

    const newText = (
      inputText.substring(0, startPos) +
      `<c${colorCode}></c>` +
      inputText.substring(startPos)
    );

    setInputText(newText);

    setTimeout(() => {
      textArea.focus();
      textArea.setSelectionRange(newCursorPosition, newCursorPosition);
    }, 0);
  };

  const insertRainbow = () => {
    const textArea = textAreaRef.current;

    let rainbowText = '';
    for (let i = 0; i < inputText.length; i++) {
      const colorCode = (i % 7) + 1;
      rainbowText += `<c${colorCode}>${inputText[i]}</c>`;
    }

    setInputText(rainbowText);

    setTimeout(() => {
      textArea.focus();
      textArea.setSelectionRange(0, rainbowText.length);
    }, 0);
  };

  const parseColoredText = (text) => {
    const coloredSegments = [];
    let currentColorCode = null;
    let currentText = '';

    for (let i = 0; i < text.length; i++) {
      if (text[i] === '<' && text[i + 1] === 'c') {
        if (currentColorCode !== null) {
          coloredSegments.push({ code: currentColorCode, text: currentText });
          currentText = '';
        }

        let endIndex = text.indexOf('>', i + 2);
        if (endIndex === -1) {
          currentText += text[i];
          continue;
        }

        const tagContent = text.substring(i + 2, endIndex);
        const colorCode = parseInt(tagContent, 10);
        currentColorCode = colorCode;

        const endTag = `</c${colorCode}>`;
        const endTagIndex = text.indexOf(endTag, endIndex + 1);

        if (endTagIndex === -1) {
          currentText += text[i];
          continue;
        }

        const innerText = text.substring(endIndex + 1, endTagIndex);
        currentText += innerText;
        i = endTagIndex + endTag.length - 1;
      } else if (text[i] === '<' && text[i + 1] === '/' && text[i + 2] === 'c') {
        if (currentColorCode !== null) {
          coloredSegments.push({ code: currentColorCode, text: currentText });
          currentText = '';
          currentColorCode = null;
        }

        let endIndex = text.indexOf('>', i + 3);
        if (endIndex === -1) {
          currentText += text[i];
          continue;
        }

        i = endIndex;
      } else {
        currentText += text[i];
      }
    }

    if (currentColorCode !== null) {
      coloredSegments.push({ code: currentColorCode, text: currentText });
    }

    if (coloredSegments.length === 0) {
      coloredSegments.push({ code: 0, text: text })
    }

    return coloredSegments;
  };

  return (
    <Box bg="gray.800" minH="100vh" py={{ base: 6, md: 10 }} px={{ base: 3, md: 4 }}>
      <Container maxW="container.md" p={0}>
        <Box bg="lightgray" p={{ base: 4, md: 6 }} borderRadius="md" position="relative">
          <Heading as="h1" size={{ base: 'lg', md: 'xl' }} textAlign="center" mb="4">
            Text Generator for Clash of Clans
          </Heading>

          <Wrap mb="4" spacing="2" justify="center">
            <WrapItem><Button size="sm" colorScheme="blackAlpha" onClick={() => insertColorCode('0')}>Black</Button></WrapItem>
            <WrapItem><Button size="sm" colorScheme="whiteAlpha" bg="black" color="white" onClick={() => insertColorCode('1')}>White</Button></WrapItem>
            <WrapItem><Button size="sm" colorScheme="red" onClick={() => insertColorCode('2')}>Light Red</Button></WrapItem>
            <WrapItem><Button size="sm" colorScheme="green" onClick={() => insertColorCode('3')}>Green</Button></WrapItem>
            <WrapItem><Button size="sm" colorScheme="blue" onClick={() => insertColorCode('4')}>Blue</Button></WrapItem>
            <WrapItem><Button size="sm" colorScheme="blue" onClick={() => insertColorCode('5')}>Light Blue</Button></WrapItem>
            <WrapItem><Button size="sm" colorScheme="pink" onClick={() => insertColorCode('6')}>Pink</Button></WrapItem>
            <WrapItem><Button size="sm" colorScheme="yellow" onClick={() => insertColorCode('7')}>Yellow</Button></WrapItem>
            <WrapItem><Button size="sm" colorScheme="purple" onClick={() => insertColorCode('8')}>Purple</Button></WrapItem>
            <WrapItem><Button size="sm" colorScheme="red" onClick={() => insertColorCode('9')}>Dark Red</Button></WrapItem>
            <WrapItem><Button size="sm" colorScheme="purple" onClick={() => insertRainbow()}>Rainbow</Button></WrapItem>
          </Wrap>

          <Flex
            direction={{ base: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ base: 'stretch', md: 'center' }}
            gap="3"
            mb="4"
          >
            <Text fontSize={{ base: 'xl', md: 'xx-large' }}>Preview:</Text>

            <Flex alignItems="center" position="relative" wrap="wrap" gap="2">
              <Box
                w="20px"
                h="20px"
                flexShrink={0}
                bg={color}
                border="1px solid black"
                onClick={handleColorBoxClick}
                cursor="pointer"
              />
              {showColorPicker && (
                <Box position="absolute" zIndex="10" top="calc(100% + 8px)" left="0" onBlur={handleColorPickerBlur}>
                  <ChromePicker
                    color={color}
                    onChange={handleColorPickerChange}
                    onChangeComplete={handleColorBoxClick}
                  />
                </Box>
              )}
              <Input
                type="text"
                value={color}
                onChange={handleInputChange}
                placeholder="Enter color code"
                w={{ base: '120px', md: '150px' }}
              />
              <Button size="sm" onClick={handleAddColor}>Add Color</Button>
            </Flex>

            <Flex gap="2">
              <Button size="sm" colorScheme="red" onClick={handleReset}>Reset</Button>
              <Button size="sm" colorScheme="blue" onClick={handleCopyToClipboard}>Copy to clipboard</Button>
            </Flex>
          </Flex>

          <Textarea
            ref={textAreaRef}
            value={inputText}
            onChange={handleInputTextChange}
            placeholder="Enter your text here..."
            bg="white"
          />

          <Box mt="4" overflowX="auto">
            <ColoredTextRenderer parts={parseColoredText(inputText)} />
          </Box>

          <VStack mt="6" spacing="2">
            <Text fontSize="sm" color="gray" textAlign="center">
              This site is not associated with Supercell. It is a non-profit, open-source project.
            </Text>
            <a href="https://github.com/MegalithOfficial" target="_blank" rel="noopener noreferrer">
              <Icon as={FaGithub} boxSize="7" color="gray.500" />
            </a>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
}


export default App;
