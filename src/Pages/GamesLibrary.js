import React from "react";
import "./globalstyle.css";
import { motion } from "framer-motion";
import { ControllerIcon } from "../components/Menu/MenuComponents/ControllerIcon";
import { StatusBar } from "../components/ui/StatusBar";
import { LibraryTitle } from "../components/GamesLibrary/LibraryComponents/LibraryTitle";
import { LibraryBox } from "../components/GamesLibrary/LibraryBox";
import { Circles } from "../components/Circles";
import { PageLayout } from "../components/PageLayout";

const GamesLibrary = () => {
  return (
    <motion.div
      className="body"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Circles />
      <ControllerIcon />
      <StatusBar />
      <PageLayout>
        <LibraryTitle />
        <LibraryBox />
      </PageLayout>
    </motion.div>
  );
};

export default GamesLibrary;
