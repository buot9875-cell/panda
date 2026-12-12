import { motion } from 'framer-motion';
import './ChristmasTree.css';

export default function ChristmasTree() {
  return (
    <div className="tree" aria-hidden="true">
      <div className="tree__star">★</div>
      <div className="tree__tier tree__tier--1">
        <span className="tree__lights" />
      </div>
      <div className="tree__tier tree__tier--2">
        <span className="tree__lights" />
      </div>
      <div className="tree__tier tree__tier--3">
        <span className="tree__lights" />
      </div>
      <div className="tree__trunk" />
      <motion.div
        className="tree__snow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      />
    </div>
  );
}