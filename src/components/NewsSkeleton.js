// src/components/NewsSkeleton.js

import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import './NewsSkeleton.css';


const NewsSkeleton = ({ count = 3 }) => {
  const cards = Array.from({ length: count });

  return (
    <div className="container">
      <div className="row">
        {cards.map((_, index) => (
          <div className="col-md-4" key={index}>
            <div className="card my-3">
              <div className="position-absolute top-0 end-0 p-2">
                <Skeleton width={60} height={25} />
              </div>
              <Skeleton height={180} className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title">
                  <Skeleton height={20} width={`80%`} />
                </h5>
                <p className="card-text">
                  <Skeleton count={3} />
                </p>
                <p className="card-text">
                  <small className="text-muted">
                    <Skeleton width={120} />
                  </small>
                </p>
                <Skeleton height={35} width={100} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsSkeleton;
