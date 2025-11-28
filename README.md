# Welcome to your Expo Explicacion del Examen de Sistemas de Informacion 

Como una pequeña introducion al examen podemos decir que es un examen es una aplicacion que esta hecha con react native y expo en la cual la vamos ha usar para calcular los prestmos personales utilizando algunos sistemas en los cuales hacemos lo de la cuota y en la cual uno como usaurio va ingresar los datos del cliente, los parametros necesarios y el mismo hara lo que es la armotizacion y se pondran visualizar las coutas del cliente 

El proyecto esta elaborado por dos componentes en los cuales son:
ArmotizacionPlan y LoanForms, tambien en el tenemos un hooks llamado useLoanCalculator que nos van ayudar con la funcionalida directa de la aplicacion.

En el caso que podemos decir para una pequeña explicacion de cada uno de ellos podemos decir que el LoanForms es el encargado de podre hacer que se ingrese los datos del usuario, ya sea el nombre, numero de telefono, las tasa anual entre otros datos necesarios para la funcionalidad del componente.

en el caso de useLoanCalculartor en el hacemos del llamdo de las formulas necesarias para que se el pueda cumplir los requisitos ya como ser los calculos de la couta del nivelada, los interes por el periodo, el SVSD, tambien hacemos ahi los calculos del interes moratorio entre algunos mas calculos que con ellos nos hace cumplir la logica de la aplicacion.

En el caso del AmortizacionPlan en el hacemos las tabla y colocamos los componentes en los cuales vamos a mostrar el resultado, como la fecha, los dias del periodo, los interes moratorio, el pago total como tambien su saldo.

Con todo esto podemos decir que le usaurio al llenar el formulario esto se hara el envio para el hooks que hemos creado 
y en el se haria los calculos necesarios y despues de hacerlos se hara la devolucion de la tabla donde nos va tirar mes a mes y su informacion necesaria.


Con ello podemos decir que se puede hacer un pequeño calculo del prestamo bajo el sistema de couta y asi poder hacer el estumilo del prestamos del cliente directamente por medio de la aplicacion 

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
