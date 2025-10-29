import { User, Label } from './components';
import styles from './App.module.css';

const getUserFromServer = () => ({
	name: 'Иван',
	age: 25,
	email: 'ivan@mail.ru',
	phone: '+7 960-222-22-22',
});

export const App = () => {
	const user = getUserFromServer();

	return (
		<div className={styles.app}>
			<Label color="red">Приложение</Label>
			<div>Разная информация приложения</div>
			<User {...user} />
		</div>
	);
};
