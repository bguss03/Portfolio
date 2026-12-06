import { Project } from "../../data";
import { useState } from "react";

interface ProjectData {
  id: number,
  name: string,
  ket: string,
  image: string,
  tools: string[];
  repo?: string;
}

export default function Projek() {
  const [modalData, setModalData] = useState<ProjectData | null>(null);
  const [isClosing, setIsClosing] = useState<boolean>(false);

  const handleOpen = (projectData: ProjectData) => {
    setModalData(projectData);
    const modal = document.getElementById('projectModal') as HTMLDialogElement;
    if (modal) {
      modal.showModal();
    }
  };

  const handleClose = () => {
    setIsClosing(true);

    setTimeout(() => {
      const modal = document.getElementById('projectModal') as HTMLDialogElement;
      if (modal) {
        modal.close();
      }
      setModalData(null);
      setIsClosing(false);
    }, 300);
  };

  return (
    <>
      <head>
        <title>Portofolio | Project</title>
      </head>
      <div className="text-center pt-30 sm:pt-35 lg:px-2" data-aos="fade-up" >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-3xl">Projects</h2>
        </div>
        {/* TODO : Fix ukuran */}
        <div className="project-box px-10 md:px-16 lg:px-15 xl:px-70 mt-10 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {Project.map((project, index) => (
            <div
              className="border border-[#EEE6CA] dark:border-zinc-700 rounded-2xl hover:shadow-md shadow-black delay-100 overflow-hidden flex flex-col h-full cursor-pointer"
              key={project.id}
              onClick={() => handleOpen(project)}
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <div className="w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-300 "
                />
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h1 className="text-2xl font-bold my-2">{project.name}</h1>

                {/* Tambahkan line-clamp-3 (atau line-clamp-4) dan hapus flex-grow */}
                <p className="text-base/loose mb-4 opacity-70 line-clamp-3">
                  {project.ket}
                </p>

                {/* Tambahkan mt-auto agar daftar tools selalu rata bawah */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tools.map((tool, index) => (
                    <p
                      key={index}
                      className="py-1 px-2 border border-[#EEE6CA] dark:border-zinc-500 rounded-lg font-semibold text-sm hover:bg-[#eaf0d6] dark:hover:bg-zinc-700"
                    >
                      {tool}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <dialog
          id="projectModal"
          className={`modal modal-middle sm:modal-middle ${isClosing ? 'modal-closing' : ''}`}
        >
          <form method="dialog" className="modal-box bg-[#f4f8e5] dark:bg-zinc-800 rounded-2xl">
            {modalData && (
              <div>
                <img
                  src={modalData.image}
                  alt={modalData.name}
                  className="py-4 w-full rounded-2xl object-contain"
                />
                <h3 className="font-bold text-2xl">{modalData.name}</h3>
                <p className="py-4">{modalData.ket}</p>
                {modalData.repo && (
                  <a
                    href={modalData.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-[#1B56FD] hover:bg-[#134deb] text-white rounded-xl font-semibold text-sm transition-colors duration-200"
                  >
                    <i className="ri-github-fill text-lg leading-none"></i>
                    Github
                  </a>
                )}
              </div>
            )}
            <div className="modal-action mt-6">
              <button className="btn border-0 rounded-2xl" type="button" onClick={handleClose}>Close</button>
            </div>
          </form>
        </dialog>
      </div>
    </>
  );
}