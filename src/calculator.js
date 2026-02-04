const calculator = {
    add(a, b) {
      return Math.round((a+b)*100)/100;
    },
    subtract(a, b) {
      return Math.round((a-b)*100)/100;
    },
    multiply(a, b) {
      return Math.round((a*b)*100)/100;
    },
    devide(a, b) {
      return Math.round((a/b)*100)/100;
    }
  };

export default calculator;