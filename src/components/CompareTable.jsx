import CompareProductCard from "../components/CompareProductCard";
const CompareTable = (props) => {

    const specifications = props.compareItems[0]?.specifications || {};
    const specificationKeys = Object.keys(specifications);
    const tableWidth = 110 + props.compareItems.length * 180;
    return (
        <div className="w-full overflow-x-auto rounded-2xl border border-gray-200">
           <table className="w-full table-fixed" style={{ minWidth: `${tableWidth}px` }}>
                <thead>
                    <tr>
                        <th className="w-[110px] md:w-[20%] bg-gray-50 text-left align-bottom text-xs md:text-sm p-2 md:p-5 text-gray-900 text-base border-b border-gray-200 sticky left-0 z-10">  Technical specifications </th>
                        {props.compareItems.map(item => (<th className="border-l border-b border-gray-200" key={item.id}> <CompareProductCard product={item} addToCart={props.addToCart} removeFromCompare={props.removeFromCompare} /> </th>))}
                    </tr>
                </thead>

                <tbody className="text-sm">
                    {specificationKeys.map(key => (
                        <tr key={key} className="border-b border-gray-200">
                            <td className="bg-gray-50 py-5 px-5 font-medium  text-gray-700 capitalize sticky left-0 z-10">{key}</td>
                            {props.compareItems.map(item => (<td key={item.id} className="border-l border-gray-200 py-5 px-4 text-center text-gray-900">{item.specifications?.[key] ?? "-"}</td>))}
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>

    );
}

export default CompareTable; 