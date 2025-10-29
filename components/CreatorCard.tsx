interface CreatorCardProps {
  name: string;
  address: string;
  description: string;
  image: string;
}

export function CreatorCard({ name, address, description, image }: CreatorCardProps) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <div className="flex items-center space-x-4 mb-4">
        <div className="h-16 w-16 rounded-full bg-gray-800 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <h3 className="text-xl font-semibold">{name}</h3>
          <p className="text-sm text-gray-400">{address}</p>
        </div>
      </div>
      <p className="text-gray-300">{description}</p>
    </div>
  );
}
