import React, { useEffect } from "react";
import { useFormik } from "formik";
import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Select,
  Textarea,
  VStack,
  Text,
} from "@chakra-ui/react";
import * as Yup from "yup";
import FullScreenSection from "./FullScreenSection";
import useSubmit from "../hooks/useSubmit";
import { useAlertContext } from "../context/alertContext";

const ContactMeSection = () => {
  const { isLoading, response, submit } = useSubmit();
  const { onOpen } = useAlertContext();

  useEffect(() => {
    if (response) {
      onOpen(response.type, response.message);
    }
  }, [response, onOpen]);

  const formik = useFormik({
    initialValues: {
      firstName: "",
      email: "",
      type: "hireMe",
      comment: "",
    },

    validationSchema: Yup.object({
      firstName: Yup.string().required("Required"),

      email: Yup.string()
        .email("Invalid email address")
        .required("Required"),

      comment: Yup.string()
        .min(25, "Must be at least 25 characters")
        .required("Required"),
    }),

    onSubmit: (values, { resetForm }) => {
      submit(values);

      resetForm();
    },
  });

  return (
    <FullScreenSection
      isDarkBackground
      backgroundColor="#512DA8"
      py={20}
      spacing={8}
    >
      <VStack
        w={{ base: "90%", md: "1024px" }}
        p={{ base: 6, md: 16 }}
        alignItems="flex-start"
        spacing={8}
      >
        <Box>
          <Heading as="h1" id="contactme-section" mb={2}>
            Contact me
          </Heading>

          <Text color="gray.200" fontSize="lg">
            Have a project idea or collaboration in mind? Let’s connect.
          </Text>
        </Box>

        <Box
          p={8}
          rounded="xl"
          w="100%"
          bg="rgba(255,255,255,0.04)"
          boxShadow="lg"
        >
          <form onSubmit={formik.handleSubmit}>
            <VStack spacing={5}>

              <FormControl
                isInvalid={
                  formik.touched.firstName &&
                  formik.errors.firstName
                }
              >
                <FormLabel htmlFor="firstName">Name</FormLabel>

                <Input
                  id="firstName"
                  name="firstName"
                  {...formik.getFieldProps("firstName")}
                />

                <FormErrorMessage>
                  {formik.errors.firstName}
                </FormErrorMessage>
              </FormControl>

              <FormControl
                isInvalid={
                  formik.touched.email &&
                  formik.errors.email
                }
              >
                <FormLabel htmlFor="email">
                  Email Address
                </FormLabel>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  {...formik.getFieldProps("email")}
                />

                <FormErrorMessage>
                  {formik.errors.email}
                </FormErrorMessage>
              </FormControl>

              <FormControl>
                <FormLabel htmlFor="type">
                  Type of enquiry
                </FormLabel>

                <Select
                  id="type"
                  name="type"
                  {...formik.getFieldProps("type")}
                >
                  <option value="hireMe">
                    Freelance project proposal
                  </option>

                  <option value="openSource">
                    Open source consultancy session
                  </option>

                  <option value="other">
                    Other
                  </option>
                </Select>
              </FormControl>

              <FormControl
                isInvalid={
                  formik.touched.comment &&
                  formik.errors.comment
                }
              >
                <FormLabel htmlFor="comment">
                  Your message
                </FormLabel>

                <Textarea
                  id="comment"
                  name="comment"
                  height={250}
                  resize="none"
                  {...formik.getFieldProps("comment")}
                />

                <FormErrorMessage>
                  {formik.errors.comment}
                </FormErrorMessage>
              </FormControl>

              <Button
                type="submit"
                colorScheme="purple"
                width="full"
                isLoading={isLoading}
                loadingText="Submitting"
              >
                Submit
              </Button>

            </VStack>
          </form>
        </Box>
      </VStack>
    </FullScreenSection>
  );
};

export default ContactMeSection;