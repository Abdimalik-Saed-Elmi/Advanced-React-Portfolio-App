import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

import {
  faGithub,
  faLinkedin,
  faMedium,
  faStackOverflow,
} from "@fortawesome/free-brands-svg-icons";

import {
  Box,
  HStack,
  Text,
} from "@chakra-ui/react";

const socials = [
  {
    icon: faEnvelope,
    url: "mailto:hello@example.com",
  },
  {
    icon: faGithub,
    url: "https://github.com",
  },
  {
    icon: faLinkedin,
    url: "https://linkedin.com",
  },
  {
    icon: faMedium,
    url: "https://medium.com",
  },
  {
    icon: faStackOverflow,
    url: "https://stackoverflow.com",
  },
];

const Header = () => {

  const [scrollDirection, setScrollDirection] = useState("up");

  const prevScrollY = useRef(0);

  useEffect(() => {

    const handleScroll = () => {

      const currentScrollY = window.scrollY;

      if (currentScrollY > prevScrollY.current) {
        setScrollDirection("down");
      } else {
        setScrollDirection("up");
      }

      prevScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);

  const handleClick = (anchor) => () => {

    const id = `${anchor}-section`;

    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

  };

  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      right={0}
      transform={
        scrollDirection === "down"
          ? "translateY(-200px)"
          : "translateY(0)"
      }
      transitionProperty="transform"
      transitionDuration=".4s"
      transitionTimingFunction="ease-in-out"
      backgroundColor="#18181b"
      zIndex={1000}
      boxShadow="0 2px 10px rgba(0,0,0,0.3)"
    >
      <Box
        color="white"
        maxWidth="1280px"
        margin="0 auto"
      >
        <HStack
          px={{ base: 6, md: 16 }}
          py={4}
          justifyContent="space-between"
          alignItems="center"
        >

          <nav>
            <HStack spacing={6}>

              {socials.map(({ icon, url }) => (

                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FontAwesomeIcon
                    icon={icon}
                    size="lg"
                  />
                </a>

              ))}

            </HStack>
          </nav>

          <nav>
            <HStack spacing={8}>

              <Text
                cursor="pointer"
                fontWeight="medium"
                transition="0.3s"
                _hover={{ color: "#90cdf4" }}
                onClick={handleClick("projects")}
              >
                Projects
              </Text>

              <Text
                cursor="pointer"
                fontWeight="medium"
                transition="0.3s"
                _hover={{ color: "#90cdf4" }}
                onClick={handleClick("contactme")}
              >
                Contact Me
              </Text>

            </HStack>
          </nav>

        </HStack>
      </Box>
    </Box>
  );
};

export default Header;