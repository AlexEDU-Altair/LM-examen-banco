
// El saldo del usuario (que necesita ser global)
let moneyInPurse=0;

// Variables relacionadas con el cambio de divisa
let coinType=document.getElementById("moneyCoin").value;
let coinIcon="€";

/**
 * Actualiza la cantidad del saldo del usuario en pantalla cada vez que se llame a esta función
 * @author ARM
 */
function displayingPurse(){
	document.getElementById("bankPurse").innerText="Saldo: "+moneyInPurse+coinIcon;
}


/**
 * Maneja la lógica de inversión del usuario en base a la cantidad introducida
 * @author ARM
 */
function introducingMoneyToBank(){
	let moneyIntroduced=Number(document.getElementById("numbersInput").value);
	
	let HTMLIntroducingMoney="<li>Se han introducido "+moneyIntroduced+coinIcon;
	
	if(document.getElementById("acceptTerms").checked==true){
		moneyInPurse=moneyInPurse+moneyIntroduced;
		document.getElementById("historyOfMovements").innerHTML+=HTMLIntroducingMoney;
		displayingPurse();
	} else{
		alert("Acepte nuestros Términos legales para poder introducir o retirar dinero");
	}
}


/**
 * Saca del banco la cantidad de dinero especificada por el usuario, 
 * comprobando que tenga suficiente para la transacción
 * @author ARM
 */
function removingMoneyFrombank(){
	let moneyToRemove=Number(document.getElementById("numbersRemoval").value);
	
	if(document.getElementById("acceptTerms").checked==true){
		if(moneyInPurse-moneyToRemove<0){
			alert("No puede retirar esta cantidad de efectivo");
		} else{
			moneyInPurse=moneyInPurse-moneyToRemove;
			let HTMLRemovingMoney="<li>Se han retirado "+moneyToRemove+coinIcon;
			document.getElementById("historyOfMovements").innerHTML+=HTMLRemovingMoney
			displayingPurse();
		}
	} else{
		alert("Acepte nuestros Términos legales para poder introducir o retirar dinero");
	}
}

/**
 * Previsión de la inversión que quisiera realizar el usuario
 * @author ARM
 */
function investingMoney(){
	
	document.getElementById("investmentProgressPrediction").innerHTML="";
	
	let moneyToInvest=Number(document.getElementById("investing").value);
	
	let HTMLInvestingMoney="<li>Se han invertido "+moneyToInvest+coinIcon;
	document.getElementById("historyOfMovements").innerHTML+=HTMLInvestingMoney;
	
	if(moneyToInvest<=moneyInPurse){
	
		if(moneyToInvest<1000){
			
			for(month=1;month<=12;month++){
				
				moneyToInvest=(moneyToInvest*0.01)+moneyToInvest;
				
				let HTMLList="<li type=\"number\">"+moneyToInvest+coinIcon;
				
				document.getElementById("investmentProgressPrediction").innerHTML+=HTMLList;
			}
			
		} else if(moneyToInvest>=1000 && moneyToInvest<5000){
			
			for(month=1;month<=12;month++){
				
				moneyToInvest=(moneyToInvest*0.025)+moneyToInvest;
				
				let HTMLList="<li type=\"number\">"+moneyToInvest+coinIcon;
				
				document.getElementById("investmentProgressPrediction").innerHTML+=HTMLList;
			}
			
		} else if(moneyToInvest>=5000){
			
			moneyOverflowing5K=moneyToInvest-5000;
			moneyToInvest=5000;
			
			for(month=1;month<=12;month++){
				
				moneyToInvest=((moneyToInvest*0.025)+moneyToInvest)+moneyOverflowing5K;
				
				let HTMLList="<li type=\"number\">"+moneyToInvest+coinIcon;
				
				document.getElementById("investmentProgressPrediction").innerHTML+=HTMLList;
			}
			
		}
		
	} else if(moneyToInvest>moneyInPurse){
		alert("No puede invertir más del dinero que posee");
	}
	
}

/**
 * Realizar el cambio de divisa de euros y dolares
 * @author ARM
 */
function changingCoins(){
	
	coinSetToEuro=document.getElementById("selectMoneyCoin").value;
	
	if(coinSetToEuro==1){
		moneyInPurse=moneyInPurse*1.16
		coinIcon="€";
		coinSetToEuroGlobal=2;
		let HTMLChangingCoin="<li>Se ha cambiado la divisa a "+coinIcon;
		document.getElementById("historyOfMovements").innerHTML+=HTMLChangingCoin;
		displayingPurse();
	} else if(coinSetToEuro==2){
		moneyInPurse=moneyInPurse/1.16
		coinIcon="$";
		coinSetToEuroGlobal=1;
		let HTMLChangingCoin="<li>Se ha cambiado la divisa a "+coinIcon;
		document.getElementById("historyOfMovements").innerHTML+=HTMLChangingCoin;
		displayingPurse();
	}
	
}


/**
 * Mostrar el nombre del usuario en lugar del título por defecto de la página
 * @author ARM
 */
function showingUsersName(){
	let usersName=document.getElementById("usersName").value;
	
	if(usersName==""){
		alert("Introduzca su nombre correctamente");
	} else{
		document.getElementById("titleOfWebPage").innerText=usersName;
	}
}


/**
 * Resetear la página web para comenzar con los valores por defecto
 * @author ARM
 */
function resetWebPage(){
	document.getElementById("investmentProgressPrediction").innerHTML="";
	document.getElementById("historyOfMovements").innerHTML="";
	
	document.getElementById("acceptTerms").checked=false;
	
	document.getElementById("pageForm").reset();
	
	document.getElementById("moneyCoin").reset();
	coinIcon="€";
	
	moneyInPurse=0;
	displayingPurse();
	
	document.getElementById("titleOfWebPage").innerText="Página del banco más fiable del mundo";
	
	document.getElementById("usersName").value="";
	
}

