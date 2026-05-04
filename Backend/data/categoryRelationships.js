export const categoryRelationships = {
  CS: {
    related: ["Engineering", "Business", "Arts"],
    weights: {
      Engineering: 0.8,
      Business: 0.6,
      Arts: 0.4,
      Medical: 0.2
    }
  },
  Engineering: {
    related: ["CS", "Business", "Arts"],
    weights: {
      CS: 0.8,
      Business: 0.6,
      Arts: 0.3,
      Medical: 0.3
    }
  },
  Medical: {
    related: ["Engineering", "CS", "Business", "Arts"],
    weights: {
      Engineering: 0.5,
      CS: 0.3,
      Business: 0.4,
      Arts: 0.2
    }
  },
  Business: {
    related: ["CS", "Engineering", "Arts"],
    weights: {
      CS: 0.7,
      Engineering: 0.5,
      Arts: 0.5,
      Medical: 0.2
    }
  },
  Arts: {
    related: ["CS", "Business", "Engineering", "Medical"],
    weights: {
      CS: 0.6,
      Business: 0.5,
      Engineering: 0.3,
      Medical: 0.2
    }
  }
};


