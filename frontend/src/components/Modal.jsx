function Modal({children,onClose}){
    return (
        <div className="fixed inset=0 bg-black/40 flex justify-center items-center z-50">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 relative">

                <button
                    onClick={onClose}
                    className="absolute right-5 top-4 text-2xl"
                >
                    *
                </button>

                {children}

            </div>

        </div>
    );
}

export default Modal;