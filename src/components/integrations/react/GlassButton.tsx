import clsx from "clsx";
import { useStore } from "@/_global/piquo";
import type { DeepGuard } from "@/_global/types/types";
import type { ReactHTMLAttributes } from "./_models/types";
import "@/components/shared/Sections/Glass.sass";
import { useMemo } from "react";

type LinkProps = ReactHTMLAttributes['a'] & {
	href: string;
	target?: '_blank';
};
type ButtonProps = ReactHTMLAttributes['button'] & {
	href?: never;
	target?: never;
};
type Props = LinkProps | ButtonProps;

export default function GlassButton(props: DeepGuard<Props>) {
	const { navOpened$ } = useStore('navOpened');

	const isLink = useMemo(() => {
		return !!props.href
	}, [ props.href ]);

	const handleClick = () => {
		navOpened$.set(false);
	};
	const handleTouchEnd = () => {
		navOpened$.set(!navOpened$.get());
	};

	if (isLink) {
		const linkProps = props as ReactHTMLAttributes['a'];

		return (
			<a { ...linkProps } onClick={ handleClick } className={ clsx('glass mini is_dark', props.className) }>
				{ props.children }
			</a>
		)
	}

	const buttonProps = props as ReactHTMLAttributes['button'];

	return (
		<button { ...buttonProps } type="button" onTouchEnd={ handleTouchEnd } className={ clsx('glass mini is_dark', props.className) }>
			{ props.children }
		</button>
	)
}
