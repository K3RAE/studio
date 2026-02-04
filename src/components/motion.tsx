'use client';

import { motion, type MotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

type AnimatedDivProps = {
  children: ReactNode;
} & MotionProps;

export const AnimatedDiv = ({ children, ...props }: AnimatedDivProps) => {
  const defaultProps: MotionProps = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: 'easeOut' },
  };

  return <motion.div {...defaultProps} {...props}>{children}</motion.div>;
};

type StaggeredListProps = {
  children: ReactNode;
  className?: string;
};

export const StaggeredList = ({ children, className }: StaggeredListProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {children}
    </motion.div>
  );
};

export const StaggeredListItem = ({ children, className }: { children: ReactNode; className?: string }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
};
