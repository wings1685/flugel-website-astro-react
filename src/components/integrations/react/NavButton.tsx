import clsx from "clsx";
import { useStore } from "@/_global/piquo";
import type { Months } from "@/_global/lib/shared";
import type { DeepGuard } from "@/_global/types/types";
import type { ReactHTMLAttributes } from "./_models/types";
import "@/components/shared/Sections/Glass.sass";

type Props = ReactHTMLAttributes['button'] & {
	month: Months;
	name: string;
};

export default function NavButton(props: DeepGuard<Props>) {
	const { selectedMonth$ } = useStore('selectedMonth');

	const handleClick = () => {
		if (selectedMonth$.get()) return;

		selectedMonth$.set(props.month);
	};
	return (
		<button type="button" onClick={ handleClick } className={ clsx('glass mini is_dark btn_nav', props.className) } data-testid="btn-nav" data-month={ props.month }>{ props.name }</button>
	)
}
