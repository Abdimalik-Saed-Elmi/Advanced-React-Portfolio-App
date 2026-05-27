import React from "react";
import FullScreenSection from "./FullScreenSection";
import { Box, Heading, Text } from "@chakra-ui/react";
import Card from "./Card";

const projects = [
  {
    title: "React Space",
    description:
      "Interactive AR-ready React components with smooth Redux middleware integration and modern UI architecture.",
    getImageSrc: () => require("../images/photo1.jpg"),
  },
  {
    title: "React Infinite Scroll",
    description:
      "High-performance infinite scrolling experience with native-like animations and optimized rendering.",
    getImageSrc: () => require("../images/photo2.jpg"),
  },
  {
    title: "Photo Gallery",
    description:
      "Modern photography platform where creators can showcase, organize, and monetize their visual content.",
    getImageSrc: () => require("../images/photo3.jpg"),
  },
  {
    title: "Event Planner",
    description:
      "Smart mobile solution for discovering local events, experiences, and entertainment activities effortlessly.",
    getImageSrc: () => require("../images/photo4.jpg"),
  },
];

const ProjectsSection = () => {
  return (
    <FullScreenSection
      backgroundColor="#14532d"
      isDarkBackground
      p={{ base: 6, md: 10 }}
      alignItems="flex-start"
      spacing={8}
    >
      <Box mb={4}>
        <Heading
          as="h1"
          id="projects-section"
          fontSize={{ base: "3xl", md: "4xl" }}
          mb={2}
        >
          Featured Projects
        </Heading>

        <Text
          color="gray.300"
          fontSize={{ base: "md", md: "lg" }}
          maxW="700px"
        >
          A collection of frontend and React-based projects focused on
          performance, clean UI, and user experience.
        </Text>
      </Box>

      <Box
        display="grid"
        gridTemplateColumns={{
          base: "1fr",
          md: "repeat(2,minmax(0,1fr))",
        }}
        gridGap={8}
        width="100%"
      >
        {projects.map((project) => (
          <Card
            key={project.title}
            title={project.title}
            description={project.description}
            imageSrc={project.getImageSrc()}
          />
        ))}
      </Box>
    </FullScreenSection>
  );
};

export default ProjectsSection;