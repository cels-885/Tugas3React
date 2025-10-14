import React, { useState } from "react";
import initialBooks from "../../../Utils/books"; 

export default function ProductList() {
   const [books, setBooks] = useState(initialBooks);
  //   const [books, setBooks] = useState(books);

  const handleAddBook = () => {
    const newBook = {
      id: books.length + 1,
      title: "Buku Baru",
      author: "Penulis Baru",
      year: 2024,
      price: 99000,
      description: "Deskripsi buku yang baru ditambahkan.",
      image: "https://images-na.ssl-images-amazon.com/images/I/71aG+xDKSYL.jpg",
    };
    setBooks([...books, newBook]);
  };

  return (
    <>
      <div className="container my-5">
        <h2 className="pb-2 border-bottom fw-bold text-center">
          Daftar Semua Buku
        </h2>

        <div className="d-flex justify-content-end">
          <button className="btn btn-success mb-4" onClick={handleAddBook}>
            Tambah Buku Baru
          </button>
        </div>

        {books.length > 0 ? (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4 mt-2">
            {books.map((book) => (
              <div className="col" key={book.id}>
                <div className="card shadow-sm h-100">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="card-img-top book-cover rounded-top-3"
                    style={{ width: '100%', height: '500px', objectFit: 'cover' }}
                  />
                  <div className="card-body text-start d-flex flex-column">
                    <h5 className="card-title fw-bold">{book.title}</h5>
                    <p className="text-secondary mb-1">Oleh: {book.author}</p>
                    <p className="text-muted small mb-2">Tahun: {book.year}</p>
                    <p className="card-text text-secondary flex-grow-1">
                      {book.description}
                    </p>
                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <button className="btn btn-outline-primary btn-sm">
                        Lihat Detail
                      </button>
                      {book.price && (
                        <small className="text-muted">
                          Rp {book.price.toLocaleString()}
                        </small>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>Tidak ada buku yang tersedia.</p>
        )}
      </div>
      {/* <div className="container my-5">
        <h2 className="pb-2 border-bottom fw-bold">Best Seller Minggu Ini</h2>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4 mt-2">
          <div className="col">
            <div className="card shadow-sm h-100">
              <img
                src="https://images-na.ssl-images-amazon.com/images/I/71aG+xDKSYL.jpg"
                alt="The Psychology of Money"
                className="card-img-top rounded-top-3"
                style={{ height: "300px", width: "100%", objectFit: "cover" }}
              />
              <div className="card-body text-start d-flex flex-column">
                <h5 className="card-title fw-bold">The Psychology of Money</h5>
                <p className="card-text text-secondary flex-grow-1">
                  Pelajari cara berpikir yang tepat tentang uang dan keputusan
                  finansial.
                </p>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <button className="btn btn-outline-primary btn-sm">
                    Lihat Detail
                  </button>
                  <small className="text-muted">Rp 125.000</small>
                </div>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card shadow-sm h-100">
              <img
                src="https://images-na.ssl-images-amazon.com/images/I/81bsw6fnUiL.jpg"
                alt="Atomic Habits"
                className="card-img-top rounded-top-3"
                style={{ height: "300px", width: "100%", objectFit: "cover" }}
              />
              <div className="card-body text-start d-flex flex-column">
                <h5 className="card-title fw-bold">Atomic Habits</h5>
                <p className="card-text text-secondary flex-grow-1">
                  Buku tentang membangun kebiasaan kecil yang berdampak besar
                  dalam hidup.
                </p>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <button className="btn btn-outline-primary btn-sm">
                    Lihat Detail
                  </button>
                  <small className="text-muted">Rp 110.000</small>
                </div>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card shadow-sm h-100">
              <img
                src="https://images-na.ssl-images-amazon.com/images/I/81-QB7nDh4L.jpg"
                alt="Deep Work"
                className="card-img-top rounded-top-3"
                style={{ height: "300px", width: "100%", objectFit: "cover" }}
              />
              <div className="card-body text-start d-flex flex-column">
                <h5 className="card-title fw-bold">Deep Work</h5>
                <p className="card-text text-secondary flex-grow-1">
                  Panduan untuk fokus maksimal di dunia penuh distraksi.
                </p>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <button className="btn btn-outline-primary btn-sm">
                    Lihat Detail
                  </button>
                  <small className="text-muted">Rp 98.000</small>
                </div>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card shadow-sm h-100">
              <img
                src="https://images-na.ssl-images-amazon.com/images/I/81vpsIs58WL.jpg"
                alt="Ikigai"
                className="card-img-top rounded-top-3"
                style={{ height: "300px", width: "100%", objectFit: "cover" }}
              />
              <div className="card-body text-start d-flex flex-column">
                <h5 className="card-title fw-bold">Ikigai</h5>
                <p className="card-text text-secondary flex-grow-1">
                  Rahasia panjang umur dan bahagia dari masyarakat Jepang.
                </p>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <button className="btn btn-outline-primary btn-sm">
                    Lihat Detail
                  </button>
                  <small className="text-muted">Rp 95.000</small>
                </div>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card shadow-sm h-100">
              <img
                src="https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg"
                alt="Rich Dad Poor Dad"
                className="card-img-top rounded-top-3"
                style={{ height: "300px", width: "100%", objectFit: "cover" }}
              />
              <div className="card-body text-start d-flex flex-column">
                <h5 className="card-title fw-bold">Rich Dad Poor Dad</h5>
                <p className="card-text text-secondary flex-grow-1">
                  Mindset keuangan sehat untuk mencapai kebebasan finansial.
                </p>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <button className="btn btn-outline-primary btn-sm">
                    Lihat Detail
                  </button>
                  <small className="text-muted">Rp 120.000</small>
                </div>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card shadow-sm h-100">
              <img
                src="https://images-na.ssl-images-amazon.com/images/I/81drfTT9ZfL.jpg"
                alt="Start With Why"
                className="card-img-top rounded-top-3"
                style={{ height: "300px", width: "100%", objectFit: "cover" }}
              />
              <div className="card-body text-start d-flex flex-column">
                <h5 className="card-title fw-bold">Start With Why</h5>
                <p className="card-text text-secondary flex-grow-1">
                  Simon Sinek menjelaskan mengapa pemimpin hebat selalu memulai
                  dari “mengapa”.
                </p>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <button className="btn btn-outline-primary btn-sm">
                    Lihat Detail
                  </button>
                  <small className="text-muted">Rp 135.000</small>
                </div>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card shadow-sm h-100">
              <img
                src="https://images-na.ssl-images-amazon.com/images/I/81gepf1eMqL.jpg"
                alt="The Subtle Art of Not Giving a F*ck"
                className="card-img-top rounded-top-3"
                style={{ height: "300px", width: "100%", objectFit: "cover" }}
              />
              <div className="card-body text-start d-flex flex-column">
                <h5 className="card-title fw-bold">
                  The Subtle Art of Not Giving a F*ck
                </h5>
                <p className="card-text text-secondary flex-grow-1">
                  Buku inspiratif untuk hidup lebih tenang dan fokus pada hal
                  penting.
                </p>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <button className="btn btn-outline-primary btn-sm">
                    Lihat Detail
                  </button>
                  <small className="text-muted">Rp 105.000</small>
                </div>
              </div>
            </div>
          </div>

          <div className="col">
            <div className="card shadow-sm h-100">
              <img
                src="https://images-na.ssl-images-amazon.com/images/I/91uwocAMtSL.jpg"
                alt="Becoming"
                className="card-img-top rounded-top-3"
                style={{ height: "300px", width: "100%", objectFit: "cover" }}
              />
              <div className="card-body text-start d-flex flex-column">
                <h5 className="card-title fw-bold">Becoming</h5>
                <p className="card-text text-secondary flex-grow-1">
                  Memoar Michelle Obama yang menginspirasi banyak pembaca di
                  seluruh dunia.
                </p>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <button className="btn btn-outline-primary btn-sm">
                    Lihat Detail
                  </button>
                  <small className="text-muted">Rp 130.000</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}
    </>
  );
}
