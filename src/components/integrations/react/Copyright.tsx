import { useEffect, useState } from "react";
import { flugel } from "@/_global/lib/shared";

export default function Copyright() {
	const [ year, setYear ] = useState<number>(2026);

	useEffect(() => {
		setYear((new Date()).getFullYear());
	}, []);

	return (
		<p className="copyright monospace">{ flugel } &copy; { year }</p>
	)
}
