import { 
    IonContent, 
    IonHeader, 
    IonPage, 
    IonTitle, 
    IonToolbar, IonButtons,
    IonMenuButton } from '@ionic/react';

const Explore: React.FC = () => {
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonMenuButton></IonMenuButton>
                    </IonButtons>
                    <IonTitle>Explore</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className='ion-padding'>
                <h1>Explore Hunza Valley With Us!</h1>
                
            </IonContent>
        </IonPage>
    )
}

export default Explore