function MyDecorator(target: Function) {
    console.log("Декорируем класс:", target.name);
}
