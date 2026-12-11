
export const productContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

export const imageVariant = {
  hidden: {
    opacity: 0,
    scale: 0.94
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
};

export const detailVariant = {
  hidden: {
    opacity: 0,
    x: 30
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export const buttonVariant = {
  whileHover: {
    y: -3,
    scale: 1.02
  },
  whileTap: {
    scale: 0.96
  }
};
