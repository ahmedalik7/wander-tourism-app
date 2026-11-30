import { 
    IonButton, 
    IonContent, 
    IonHeader, 
    IonPage, 
    IonTitle, 
    IonToolbar, 
    IonInput, 
    IonItem, 
    IonIcon, 
    IonAlert, 
    useIonRouter, 
    IonRouterContext
} from '@ionic/react';
import { personOutline, lockClosedOutline } from 'ionicons/icons';
import { useState } from 'react';
import '../css/Login.css';

const Login: React.FC = () => {

    
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [alertHeader, setAlertHeader] = useState('');

    const router = useIonRouter();

    const handleLogin = () => {
        
        // Simple validation
        if (email.trim() === '' || password.trim() === '') {
            setAlertHeader('Error');
            setAlertMessage('Please enter both email and password.');
            setShowAlert(true);
            return;
        }

        // Dummy login logic
        if (email === 'test@example.com' && password === 'password123') {
            // Redirect to home after a short delay (optional)
            router.push('/app', 'root');
        } else {
            setAlertHeader('Login Failed');
            setAlertMessage('Invalid email or password.');
            setShowAlert(true);
        }
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Login</IonTitle>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
                <IonItem>
                    <IonIcon icon={personOutline} slot="start" />
                    <IonInput 
                        label="Email"
                        type="email" 
                        placeholder="Enter your email" 
                        value={email} 
                        onIonChange={e => setEmail(e.detail.value!)} 
                    />
                </IonItem>

                <IonItem>
                    <IonIcon icon={lockClosedOutline} slot="start" />
                    <IonInput 
                        label="Password"
                        type="password" 
                        placeholder="Enter your password" 
                        value={password} 
                        onIonChange={e => setPassword(e.detail.value!)} 
                    />
                </IonItem>

                <IonButton expand="block" onClick={handleLogin} className="login-button">
                    Login
                </IonButton>

                <IonAlert
                    isOpen={showAlert}
                    onDidDismiss={() => setShowAlert(false)}
                    header={alertHeader}
                    message={alertMessage}
                    buttons={['OK']}
                />
            </IonContent>
        </IonPage>
    );
};

export default Login;