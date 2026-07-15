function Modal({children,onClose}){
    return (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-start overflow-y-auto p-6 z-50">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-8 relative">

                <button
                    onClick={onClose}
                    className="absolute right-5 top-4 text-2xl text-gray-500 hover:text-black"
                >
                    &times;
                </button>

                {children}

            </div>

        </div>
    );
}

export default Modal;