import { getSamples } from "@/lib/samples";
import SamplesContent from "@/components/SamplesContent";
export default async function SamplesPage(){const samples=(await getSamples()).slice(0,6);return <SamplesContent samples={samples}/>}
