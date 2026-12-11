import { useState } from "react";
import { useObserve } from "@legendapp/state/react";
import { useStore } from "@/_global/piquo";

export default function NavCheckbox() {
	const { navOpened$ } = useStore('navOpened');

	const [ isChecked, setChecked ] = useState(false);

	useObserve(() => {
		setChecked(navOpened$.get());
	})

	return (
		<input type="checkbox" checked={ isChecked } onChange={ () => {} } />
	)
}
